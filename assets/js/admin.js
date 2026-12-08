/**
 * Copy-to-clipboard + live embed code builder.
 *
 * Two clipboard modes:
 *   - data-clipboard="literal text"       copies the attribute value directly.
 *   - data-target="#some-element"         copies the textContent of that element
 *                                          (used by the builder that updates live).
 *
 * The builder rebuilds the shortcode and iframe snippet whenever the admin
 * changes any option (theme / colour / language / height / hide-header).
 */
( function () {
	'use strict';

	function fallbackCopy( text ) {
		var area = document.createElement( 'textarea' );
		area.value = text;
		area.setAttribute( 'readonly', 'readonly' );
		area.style.position = 'fixed';
		area.style.top = '-1000px';
		document.body.appendChild( area );
		area.select();
		document.execCommand( 'copy' );
		document.body.removeChild( area );
	}

	function markCopied( button ) {
		var label = button.getAttribute( 'data-copied-label' ) || 'Copied';
		var original = button.textContent;

		button.textContent = label;
		window.setTimeout( function () {
			button.textContent = original;
		}, 2000 );
	}

	// --- Confirm before submitting a row action ----------------------------

	document.addEventListener( 'submit', function ( event ) {
		var form = event.target;
		if ( ! form || ! form.querySelector ) {
			return;
		}

		var button = form.querySelector( 'button[data-confirm]' );
		if ( ! button ) {
			return;
		}

		if ( ! window.confirm( button.getAttribute( 'data-confirm' ) ) ) {
			event.preventDefault();
		}
	}, true );

	// --- Clipboard handlers ------------------------------------------------

	document.addEventListener( 'click', function ( event ) {
		var button = event.target.closest ? event.target.closest( '.skeduvo-copy-btn' ) : null;
		if ( ! button ) {
			return;
		}

		event.preventDefault();

		var text = button.getAttribute( 'data-clipboard' ) || '';
		var targetSelector = button.getAttribute( 'data-target' );
		if ( ! text && targetSelector ) {
			var target = document.querySelector( targetSelector );
			if ( target ) {
				text = target.textContent.trim();
			}
		}

		if ( ! text ) {
			return;
		}

		if ( navigator.clipboard && navigator.clipboard.writeText ) {
			navigator.clipboard.writeText( text ).then( function () {
				markCopied( button );
			} );
			return;
		}

		fallbackCopy( text );
		markCopied( button );
	} );

	// --- Live embed builder ------------------------------------------------

	var builder = document.querySelector( '.skeduvo-builder' );
	if ( ! builder ) {
		return;
	}

	var slug = builder.getAttribute( 'data-slug' ) || '';
	var base = builder.getAttribute( 'data-base' ) || 'https://app.skeduvo.com';

	function readOptions() {
		return {
			theme:   document.getElementById( 'skeduvo-build-theme' ).value.trim(),
			color:   document.getElementById( 'skeduvo-build-color' ).value.trim(),
			lang:    document.getElementById( 'skeduvo-build-lang' ).value.trim(),
			height:  document.getElementById( 'skeduvo-build-height' ).value.trim(),
			hideHeader: document.getElementById( 'skeduvo-build-hide' ).checked
		};
	}

	function buildShortcode( opts ) {
		var parts = [];
		if ( slug ) {
			parts.push( 'slug="' + slug + '"' );
		}
		if ( opts.theme ) {
			parts.push( 'theme="' + opts.theme + '"' );
		}
		if ( opts.color ) {
			parts.push( 'color="' + opts.color + '"' );
		}
		if ( opts.lang ) {
			parts.push( 'lang="' + opts.lang + '"' );
		}
		if ( opts.height ) {
			parts.push( 'height="' + opts.height + '"' );
		}
		if ( opts.hideHeader ) {
			parts.push( 'hide_header="true"' );
		}
		return '[skeduvo_booking' + ( parts.length ? ' ' + parts.join( ' ' ) : '' ) + ']';
	}

	function buildIframe( opts ) {
		var s = slug || 'YOUR_WORKSPACE_SLUG';
		var height = opts.height || '640';
		var src = base + '/api/embed/' + encodeURIComponent( s ) + '/embed.js';
		var query = [];
		if ( opts.theme )   query.push( 'theme=' + opts.theme );
		if ( opts.color )   query.push( 'color=' + encodeURIComponent( opts.color ) );
		if ( opts.lang )    query.push( 'lang=' + encodeURIComponent( opts.lang ) );
		if ( opts.hideHeader ) query.push( 'hideHeader=true' );
		if ( query.length ) src += '?' + query.join( '&' );

		var escSrc = src.replace( /&/g, '&amp;' );
		return '<div id="skeduvo-booking"></div>\n'
			+ '<script src="' + escSrc + '" data-target="#skeduvo-booking" data-height="' + height + '"></script>';
	}

	function refresh() {
		var opts = readOptions();
		var shortcodeEl = document.getElementById( 'skeduvo-build-code' );
		var iframeEl    = document.getElementById( 'skeduvo-build-iframe' );
		if ( shortcodeEl ) shortcodeEl.textContent = buildShortcode( opts );
		if ( iframeEl )    iframeEl.textContent    = buildIframe( opts );
	}

	builder.addEventListener( 'input', refresh );
	builder.addEventListener( 'change', refresh );
} )();
