import { TreeViewItem, TreeViewPointerEvent } from "dso-toolkit";

export interface TreeView {
  collection: TreeViewItem[];
  /** Emitted when a node is opened */
  dsoOpenItem: (e: CustomEvent<TreeViewItem[]>) => void;
  /** Emitted when a node is closed */
  dsoCloseItem: (e: CustomEvent<TreeViewItem[]>) => void;
  /** Emitted when an item is clicked */
  dsoClickItem: (e: CustomEvent<TreeViewPointerEvent>) => void;
}
