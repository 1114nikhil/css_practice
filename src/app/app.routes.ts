import { Routes } from '@angular/router';
import { CssBoxModelSize } from './component/basics/css-box-model-size/css-box-model-size';
import { Var } from './component/basics/var/var';

export const routes: Routes = [

    {path:'box-model',component:CssBoxModelSize},
    {path:'var',component:Var}
];
