/* Published source figures. Image annotations are evidence, not geographic boundaries. */
window.PF = window.PF || {};
PF.sourceImages = (() => {
  let figures = [], initialization, disposeViewer;
  const ids = value => Array.isArray(value) ? value : typeof value === 'string' ? value.split('|').filter(Boolean) : [];
  const unique = records => {
    const seen = new Set();
    return records.filter(record => {
      if (!record || typeof record.image !== 'string' || !record.image) return false;
      const key = record.id || record.image;
      if (seen.has(key)) return false;
      seen.add(key); return true;
    });
  };
  const figureLabel = source => {
    const title = source.title || 'Source image';
    return source.figure && !/^fig(?:ure)?\.?\s*\d/i.test(title) ? `Figure ${source.figure} · ${title}` : title;
  };
  const safeUrl = value => {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const parsed = new URL(value, window.location.href);
      return ['http:', 'https:'].includes(parsed.protocol) ? value : '';
    } catch { return ''; }
  };
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (text, action, className) => {
    const node = element('button', className, text);
    node.type = 'button'; node.addEventListener('click', action); return node;
  };
  const highlightFor = (source, propertyId) => {
    const annotation = source.property_highlights?.[propertyId];
    if (!annotation) return source;
    const points = Array.isArray(annotation) ? annotation : annotation.points;
    if (!Array.isArray(points)) return source;
    const normalized = annotation.coordinate_space === 'normalized'
      ? points : points.map(point => [point[0] / source.width, point[1] / source.height]);
    return {...source, highlight: normalized, highlight_label: annotation.label || 'Selected tract on the source image'};
  };
  const api = {
    records: {
      prop_peachtree_santee: [{
        title: 'Peachtree tract · location source',
        image: 'assets/sources/peachtree-altizer-figure-3.png',
        alt: 'Figure 3: USGS Santee quadrangle with the Peachtree tract outlined in red and a red site point.',
        citation: 'Kendanne M. Altizer, “Three Hoes in the Kitchen: The Conceptualization of Peachtree Plantation, St. James Santee Parish, South Carolina” (MS thesis, Clemson University, 2014), p. 4, fig. 3. Image courtesy of Sabine & Waters, Inc.; base map: U.S. Geological Survey.',
        url: 'https://tigerprints.clemson.edu/all_theses/2013',
        note: 'The figure shows the tract and site context. The map marker remains an approximate house-site reference derived from HABS SC-882 coordinates. This cropped figure has not been georeferenced independently; its red outline is not asserted as the plantation’s 1773 boundary.'
      }]
    },
    loadError: null,
    init() {
      if (initialization) return initialization;
      initialization = (async () => {
        try {
          const response = await fetch('data/smith/figures.json');
          if (!response.ok) throw new Error(`Source catalogue could not load (${response.status}).`);
          const manifest = await response.json();
          if (!Array.isArray(manifest.figures)) throw new Error('Source catalogue has no figures array.');
          figures = unique(manifest.figures); api.loadError = null;
        } catch (error) {
          api.loadError = error.message || 'Source catalogue could not load.';
          // A failed Smith catalogue must not disable existing Peachtree evidence.
          figures = []; initialization = undefined;
        }
        return api.allFigures();
      })();
      return initialization;
    },
    forProperty(property) {
      const propertyId = typeof property === 'string' ? property : property?.prop_id;
      const embedded = Array.isArray(property?.source_images) ? property.source_images : [];
      return unique([...embedded, ...(api.records[propertyId] || []),
        ...figures.filter(source => propertyId && ids(source.property_ids).includes(propertyId))])
        .map(source => highlightFor(source, propertyId));
    },
    forIndividual(person) {
      const individualId = typeof person === 'string' ? person : person?.ind_id;
      const embedded = Array.isArray(person?.source_images) ? person.source_images : [];
      return unique([...embedded, ...figures.filter(source => individualId && ids(source.individual_ids).includes(individualId))]);
    },
    allFigures() { return [...figures]; },
    gallery(records = api.allFigures()) {
      const gallery = element('div', 'source-figure-gallery');
      for (const source of unique(records)) {
        const card = button('', () => api.open(source), 'source-figure-card');
        card.setAttribute('aria-label', `View ${figureLabel(source)}`);
        const image = element('img', 'source-figure-thumbnail');
        image.alt = ''; // The enclosing button supplies the accessible figure name.
        image.loading = 'lazy'; image.decoding = 'async';
        if (source.width > 0 && source.height > 0) { image.width = source.width; image.height = source.height; }
        const fallback = element('span', 'source-figure-thumbnail-error', 'Preview unavailable · open image');
        fallback.hidden = true;
        image.addEventListener('error', () => { image.hidden = true; fallback.hidden = false; });
        const thumbnailUrl = safeUrl(source.thumbnail) || safeUrl(source.image);
        if (thumbnailUrl) image.src = thumbnailUrl;
        else { image.hidden = true; fallback.hidden = false; }
        card.append(image, fallback, element('span', 'source-figure-card-title', figureLabel(source)));
        if (source.citation) card.append(element('span', 'source-figure-card-citation', source.citation));
        gallery.append(card);
      }
      return gallery;
    },
    open(source) {
      if (!source?.image || !safeUrl(source.image)) return;
      if (PF.timeline?.playing) PF.timeline.pause();
      disposeViewer?.();
      const opener = document.activeElement;
      let dialog = document.getElementById('source-image-dialog');
      if (!dialog) { dialog = element('dialog'); dialog.id = 'source-image-dialog'; document.body.append(dialog); }
      dialog.replaceChildren(); dialog.setAttribute('aria-labelledby', 'source-image-title');
      const header = element('header', 'source-image-header');
      const title = element('h2', '', figureLabel(source)); title.id = 'source-image-title';
      const close = button('Close', () => dialog.close(), 'source-image-close');
      close.setAttribute('aria-label', 'Close source image'); header.append(title, close);
      const toolbar = element('div', 'source-image-toolbar');
      toolbar.setAttribute('role', 'group'); toolbar.setAttribute('aria-label', 'Image controls');
      const zoomOut = button('−', () => setZoom(zoomLevel - 25)); zoomOut.setAttribute('aria-label', 'Zoom out');
      const zoomLabel = element('label', 'source-image-zoom-label', 'Zoom');
      const zoom = element('input');
      zoom.type = 'range'; zoom.min = '100'; zoom.max = '400'; zoom.step = '1'; zoom.value = '100';
      zoom.setAttribute('aria-label', 'Image zoom, percent of fitted size'); zoomLabel.append(zoom);
      const zoomIn = button('+', () => setZoom(zoomLevel + 25)); zoomIn.setAttribute('aria-label', 'Zoom in');
      const zoomOutput = element('output', 'source-image-zoom-output', '100%');
      const reset = button('Fit image', () => { setZoom(100); viewport.scrollTo(0, 0); });
      toolbar.append(zoomOut, zoomLabel, zoomOutput, zoomIn, reset);
      const viewport = element('div', 'source-image-viewport');
      viewport.tabIndex = 0; viewport.setAttribute('role', 'region');
      viewport.setAttribute('aria-label', 'Source image. Scroll or drag to pan; pinch or use the zoom controls to enlarge.');
      viewport.setAttribute('aria-busy', 'true');
      const status = element('p', 'source-image-status', 'Loading source image…'); status.setAttribute('role', 'status');
      const canvas = element('div', 'source-image-canvas'); canvas.hidden = true;
      const image = element('img', 'source-image-full');
      image.alt = source.alt || source.title || 'Historical source image'; image.draggable = false; image.decoding = 'async';
      canvas.append(image); viewport.append(status, canvas);
      const footer = element('footer', 'source-image-footer');
      footer.append(element('p', 'source-image-instruction', '100% fits the image. Zoom changes display size; it does not add image detail. Scroll or drag to pan. Pinch to zoom. Escape closes.'));
      if (source.citation) footer.append(element('p', 'source-image-citation', source.citation));
      if (source.note) footer.append(element('p', 'source-image-note', source.note));
      const links = element('div', 'source-image-links');
      const original = element('a', '', 'Open original image');
      original.href = source.image; original.target = '_blank'; original.rel = 'noopener';
      const download = element('a', '', 'Download image');
      download.href = source.image; download.download = source.image.split('/').pop().split('?')[0];
      links.append(original, download);
      if (safeUrl(source.url)) {
        const link = element('a', '', 'Open full source');
        link.href = source.url; link.target = '_blank'; link.rel = 'noopener'; links.append(link);
      }
      footer.append(links);
      const propertyRecords = PF.data?.raw?.PROPERTIES || [];
      const relatedProperties = ids(source.property_ids)
        .map(id => propertyRecords.find(property => property.prop_id === id))
        .filter(Boolean);
      if (relatedProperties.length && typeof PF.panels?.showProperty === 'function') {
        const related = element('div', 'source-image-related');
        related.append(element('p', '', 'Related property records'));
        const propertyLinks = element('div', 'source-image-property-links');
        for (const property of relatedProperties) {
          propertyLinks.append(button(property.name || property.prop_id, () => {
            dialog.close(); PF.panels.showProperty(property);
          }));
        }
        related.append(propertyLinks); footer.append(related);
      }
      const validHighlight = Array.isArray(source.highlight) && source.highlight.length >= 3 &&
        source.highlight.every(point => Array.isArray(point) && point.length >= 2 &&
          point.every(value => Number.isFinite(value) && value >= 0 && value <= 1));
      if (validHighlight) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 1 1'); svg.setAttribute('preserveAspectRatio', 'none');
        svg.setAttribute('class', 'source-image-highlight'); svg.setAttribute('aria-hidden', 'true');
        const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        polygon.setAttribute('points', source.highlight.map(point => point.join(',')).join(' ')); svg.append(polygon); canvas.append(svg);
        const label = element('label', 'source-image-highlight-toggle');
        const toggle = element('input'); toggle.type = 'checkbox'; toggle.checked = true;
        toggle.addEventListener('change', () => { svg.style.display = toggle.checked ? '' : 'none'; });
        label.append(toggle, document.createTextNode(source.highlight_label || 'Show selected tract')); toolbar.append(label);
        footer.append(element('p', 'source-image-note', 'The highlight follows the tract on this source image. It is not a surveyed location on the modern map.'));
      }
      dialog.append(header, toolbar, viewport, footer);
      let zoomLevel = 100, ready = false, active = true, baseWidth = 0, baseHeight = 0;
      const controls = [zoomOut, zoom, zoomIn, reset];
      const updateControls = () => {
        controls.forEach(control => { control.disabled = !ready; });
        zoomOut.disabled = !ready || zoomLevel <= 100; zoomIn.disabled = !ready || zoomLevel >= 400;
        zoom.value = String(Math.round(zoomLevel)); zoomOutput.value = `${Math.round(zoomLevel)}%`; zoomOutput.textContent = `${Math.round(zoomLevel)}%`;
      };
      const renderSize = () => {
        canvas.style.width = `${baseWidth * zoomLevel / 100}px`; canvas.style.height = `${baseHeight * zoomLevel / 100}px`;
        viewport.classList.toggle('is-zoomed', zoomLevel > 100); updateControls();
      };
      function setZoom(value, anchor) {
        if (!ready) return;
        const point = anchor || {x: viewport.clientWidth / 2, y: viewport.clientHeight / 2};
        const relativeX = (viewport.scrollLeft + point.x - canvas.offsetLeft) / (canvas.offsetWidth || baseWidth);
        const relativeY = (viewport.scrollTop + point.y - canvas.offsetTop) / (canvas.offsetHeight || baseHeight);
        zoomLevel = Math.max(100, Math.min(400, value)); renderSize();
        viewport.scrollLeft = relativeX * canvas.offsetWidth + canvas.offsetLeft - point.x;
        viewport.scrollTop = relativeY * canvas.offsetHeight + canvas.offsetTop - point.y;
      }
      const fit = () => {
        if (!ready || !active) return;
        const ratio = Math.min(viewport.clientWidth / image.naturalWidth, viewport.clientHeight / image.naturalHeight, 1);
        baseWidth = image.naturalWidth * ratio; baseHeight = image.naturalHeight * ratio; renderSize();
      };
      zoom.addEventListener('input', () => setZoom(Number(zoom.value)));
      const imageFailure = () => {
        if (!active) return;
        ready = false; canvas.hidden = true; status.hidden = false;
        status.textContent = 'This image could not load. Try opening the original image or the full source below.';
        viewport.setAttribute('aria-busy', 'false'); updateControls();
      };
      image.addEventListener('load', async () => {
        // A large async-decoded WebP can fire load while its raster is still unpainted.
        // Keep the loading state until the actual source pixels are ready to display.
        try { if (image.decode) await image.decode(); }
        catch { imageFailure(); return; }
        if (!active) return;
        ready = true; canvas.hidden = false; status.hidden = true; fit();
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        if (active) viewport.setAttribute('aria-busy', 'false');
      });
      image.addEventListener('error', imageFailure);
      // Controlled touch pinch and pan preserve the source raster without a generated substitute.
      const pointers = new Map(); let previousGesture;
      const gesture = () => {
        const values = [...pointers.values()];
        if (values.length === 1) return {x: values[0].x, y: values[0].y, distance: 0};
        const [a, b] = values;
        return {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y)};
      };
      viewport.addEventListener('pointerdown', event => {
        if (!ready || event.button > 0) return;
        pointers.set(event.pointerId, {x: event.clientX, y: event.clientY}); viewport.setPointerCapture?.(event.pointerId); previousGesture = gesture();
      });
      viewport.addEventListener('pointermove', event => {
        if (!pointers.has(event.pointerId)) return;
        pointers.set(event.pointerId, {x: event.clientX, y: event.clientY}); const next = gesture();
        if (previousGesture.distance && next.distance) {
          const rect = viewport.getBoundingClientRect();
          setZoom(zoomLevel * next.distance / previousGesture.distance, {x: next.x - rect.left, y: next.y - rect.top});
        }
        viewport.scrollLeft += previousGesture.x - next.x; viewport.scrollTop += previousGesture.y - next.y; previousGesture = next;
      });
      const endPointer = event => { pointers.delete(event.pointerId); previousGesture = pointers.size ? gesture() : undefined; };
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => viewport.addEventListener(type, endPointer));
      const onKey = event => {
        if (event.key === 'Escape') { event.preventDefault(); dialog.close(); }
        else if (event.target.tagName !== 'INPUT' && ['+', '=', '-', '0'].includes(event.key)) {
          event.preventDefault(); setZoom(event.key === '0' ? 100 : zoomLevel + (event.key === '-' ? -25 : 25));
        }
      };
      dialog.addEventListener('keydown', onKey);
      const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
      resizeObserver?.observe(viewport); window.addEventListener('resize', fit);
      const cleanup = () => {
        active = false; resizeObserver?.disconnect(); window.removeEventListener('resize', fit);
        dialog.removeEventListener('keydown', onKey); dialog.removeEventListener('close', onClose); pointers.clear();
      };
      const onClose = () => {
        // A queued close event from the previous image must not dispose a reopened viewer.
        if (dialog.open) return;
        cleanup(); if (opener?.isConnected) opener.focus();
      };
      disposeViewer = cleanup; dialog.addEventListener('close', onClose); updateControls();
      if (!dialog.open) dialog.showModal();
      close.focus(); image.src = source.image; return dialog;
    }
  };
  return api;
})();
