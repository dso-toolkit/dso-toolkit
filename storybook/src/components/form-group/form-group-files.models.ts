import { FormGroupBase } from "./form-group.base-model.js";

export type FormGroupFilesAddFileButtonVariant = "primary" | "secondary";

export interface FormGroupFiles extends FormGroupBase {
  group: "files";
  addFileButtonVariant: FormGroupFilesAddFileButtonVariant;
  files: FormGroupFilesFile[];
  warning: string;
}

export interface FormGroupFilesFile {
  filename: string;
  confidential?: boolean;
  uploading?: boolean;
}
