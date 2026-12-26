import {
  DsoViewerGridCustomEvent,
  ViewerGridActiveTabSwitchEvent,
  ViewerGridChangeSizeAnimationEndEvent,
  ViewerGridChangeSizeEvent,
  ViewerGridCloseFilterPanelEvent,
  ViewerGridCloseOverlayEvent,
  ViewerGridMainToggleEvent,
  ViewerGridPanelSize,
  ViewerGridTab,
} from "dso-toolkit";
import { TemplateResult } from "lit-html";

export interface ViewerGrid {
  filterPanelOpen?: boolean;
  filterPanelTitle?: string;
  overlayOpen?: boolean;
  documentPanelOpen?: boolean;
  print?: boolean;
  mainSize?: ViewerGridPanelSize;
  activeTab?: ViewerGridTab;
  documentPanelSize?: ViewerGridPanelSize;
  mainPanelExpanded?: boolean;
  mainPanelHidden?: boolean;
  dsoMainSizeChangeAnimationEnd?: (e: DsoViewerGridCustomEvent<ViewerGridChangeSizeAnimationEndEvent>) => void;
  dsoCloseOverlay?: (e: DsoViewerGridCustomEvent<ViewerGridCloseOverlayEvent>) => void;
  dsoCloseFilterPanel?: (e: DsoViewerGridCustomEvent<ViewerGridCloseFilterPanelEvent>) => void;
  dsoActiveTabSwitch?: (e: DsoViewerGridCustomEvent<ViewerGridActiveTabSwitchEvent>) => void;
  dsoDocumentPanelSizeChange?: (e: DsoViewerGridCustomEvent<ViewerGridChangeSizeEvent>) => void;
  dsoDocumentPanelSizeChangeAnimationEnd?: (e: DsoViewerGridCustomEvent<ViewerGridChangeSizeAnimationEndEvent>) => void;
  dsoMainPanelToggle?: (e: DsoViewerGridCustomEvent<ViewerGridMainToggleEvent>) => void;
  topBar?: TemplateResult | string;
  navbarActions?: TemplateResult | string;
  filterPanel?: TemplateResult | string;
  main: TemplateResult | string;
  map: TemplateResult | string;
  legend?: TemplateResult | string;
  documentPanel?: TemplateResult | string;
  overlay?: TemplateResult | string;
}

export interface ViewerGridMainExpandEvent {
  expand: boolean;
}
