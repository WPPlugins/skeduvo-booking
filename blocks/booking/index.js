/**
 * Editor side of the "skeduvo/booking" block.
 *
 * Plain JavaScript on purpose: no build step is required. The attributes are
 * declared here in the same shape as in block.json.
 */
( function ( blocks, element, blockEditor, components, i18n ) {
	'use strict';

	var el = element.createElement;
	var __ = i18n.__;
	var useBlockProps = blockEditor.useBlockProps;
	var InspectorControls = blockEditor.InspectorControls;
	var PanelBody = components.PanelBody;
	var TextControl = components.TextControl;
	var SelectControl = components.SelectControl;
	var ToggleControl = components.ToggleControl;

	blocks.registerBlockType( 'skeduvo/booking', {
		// Mirrored from block.json so the block also shows up correctly in the
		// inserter when the editor only has this script to go by.
		title: __( 'Skeduvo Booking', 'skeduvo-booking' ),
		description: __( 'Embed the booking page of your Skeduvo workspace.', 'skeduvo-booking' ),
		category: 'widgets',
		icon: 'calendar-alt',
		keywords: [ 'booking', 'appointment', 'reservation', 'skeduvo' ],
		attributes: {
			slug: { type: 'string', default: '' },
			theme: { type: 'string', default: '' },
			color: { type: 'string', default: '' },
			lang: { type: 'string', default: '' },
			height: { type: 'string', default: '' },
			hideHeader: { type: 'boolean', default: false }
		},

		edit: function ( props ) {
			var atts = props.attributes || {};
			var setAttributes = props.setAttributes;

			function set( key ) {
				return function ( value ) {
					var next = {};
					next[ key ] = value;
					setAttributes( next );
				};
			}

			var blockProps = useBlockProps ? useBlockProps() : {};

			return el(
				element.Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{
							title: __( 'Booking options', 'skeduvo-booking' ),
							initialOpen: true
						},
						el( TextControl, {
							label: __( 'Workspace slug', 'skeduvo-booking' ),
							value: atts.slug || '',
							onChange: set( 'slug' ),
							help: __( 'Leave empty to use the workspace saved on the Skeduvo settings page.', 'skeduvo-booking' )
						} ),
						el( SelectControl, {
							label: __( 'Theme', 'skeduvo-booking' ),
							value: atts.theme || '',
							options: [
								{ label: __( 'Workspace default', 'skeduvo-booking' ), value: '' },
								{ label: __( 'Auto', 'skeduvo-booking' ), value: 'auto' },
								{ label: __( 'Light', 'skeduvo-booking' ), value: 'light' },
								{ label: __( 'Dark', 'skeduvo-booking' ), value: 'dark' }
							],
							onChange: set( 'theme' )
						} ),
						el( TextControl, {
							label: __( 'Accent colour', 'skeduvo-booking' ),
							value: atts.color || '',
							placeholder: '#2563eb',
							onChange: set( 'color' )
						} ),
						el( TextControl, {
							label: __( 'Language', 'skeduvo-booking' ),
							value: atts.lang || '',
							placeholder: 'en / zh-CN',
							onChange: set( 'lang' )
						} ),
						el( TextControl, {
							label: __( 'Initial height (px)', 'skeduvo-booking' ),
							value: atts.height || '',
							placeholder: '640',
							onChange: set( 'height' )
						} ),
						el( ToggleControl, {
							label: __( 'Hide the booking page header', 'skeduvo-booking' ),
							checked: !! atts.hideHeader,
							onChange: set( 'hideHeader' )
						} )
					)
				),
				el(
					'div',
					blockProps,
					el(
						'div',
						{ className: 'skeduvo-block-preview' },
						el( 'strong', null, __( 'Skeduvo booking form', 'skeduvo-booking' ) ),
						el( 'p', null, __( 'The booking form is embedded when the page is published.', 'skeduvo-booking' ) )
					)
				)
			);
		},

		// Dynamic block: the markup comes from the server render callback.
		save: function () {
			return null;
		}
	} );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.i18n );
