import { DsoTreeViewCustomEvent, TreeViewItem, TreeViewPointerEvent } from "dso-toolkit";

export interface TreeView {
  collection: TreeViewItem[];
  /** Emitted when a node is opened */
  dsoOpenItem: (e: DsoTreeViewCustomEvent<TreeViewItem[]>) => void;
  /** Emitted when a node is closed */
  dsoCloseItem: (e: DsoTreeViewCustomEvent<TreeViewItem[]>) => void;
  /** Emitted when an item is clicked */
  dsoClickItem: (e: DsoTreeViewCustomEvent<TreeViewPointerEvent>) => void;
}
