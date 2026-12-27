import {
  BaseLayer,
  BaseLayerChangeEvent,
  DsoMapBaseLayersCustomEvent,
  DsoMapControlsCustomEvent,
  DsoMapOverlaysCustomEvent,
  MapControlsDisableZoom,
  MapControlsToggleEvent,
  Overlay,
  OverlayChangeEvent,
} from "dso-toolkit";

export interface MapControls {
  dsoZoomIn?: (e: DsoMapControlsCustomEvent<MouseEvent>) => void;
  dsoZoomOut?: (e: DsoMapControlsCustomEvent<MouseEvent>) => void;
  dsoToggle?: (e: DsoMapControlsCustomEvent<MapControlsToggleEvent>) => void;
  open: boolean;
  baseLayers: BaseLayer[];
  dsoBaseLayerChange?: (e: DsoMapBaseLayersCustomEvent<BaseLayerChangeEvent>) => void;
  overlays: Overlay[];
  dsoToggleOverlay?: (e: DsoMapOverlaysCustomEvent<OverlayChangeEvent>) => void;
  disableZoom?: MapControlsDisableZoom;
}
