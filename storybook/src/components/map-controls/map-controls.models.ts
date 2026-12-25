import {
  BaseLayer,
  BaseLayerChangeEvent,
  MapControlsDisableZoom,
  MapControlsToggleEvent,
  Overlay,
  OverlayChangeEvent,
} from "dso-toolkit";

export interface MapControls {
  dsoZoomIn?: (e: CustomEvent<MouseEvent>) => void;
  dsoZoomOut?: (e: CustomEvent<MouseEvent>) => void;
  dsoToggle?: (e: CustomEvent<MapControlsToggleEvent>) => void;
  open: boolean;
  baseLayers: BaseLayer[];
  dsoBaseLayerChange?: (e: CustomEvent<BaseLayerChangeEvent>) => void;
  overlays: Overlay[];
  dsoToggleOverlay?: (e: CustomEvent<OverlayChangeEvent>) => void;
  disableZoom?: MapControlsDisableZoom;
}
