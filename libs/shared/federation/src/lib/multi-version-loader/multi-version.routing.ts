import { Routes } from "@angular/router";
import { MultiVersionConfig } from "./multi-version.model";
import { MultiVersionWrapper } from "./multi-version.wrapper";

export function loadMultiVersionMfe(
  remoteName: string,
  exposedModule: string,
  elementName: string
): Routes {
  return [{
    path: '',
    component: MultiVersionWrapper,
    data: { remoteName, exposedModule, elementName }
  }];
}
