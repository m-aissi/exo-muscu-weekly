import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
// 1. Ajoute cette ligne d'import avec le bon chemin
import { BodyMapComponent } from './body-map/body-map.component'; 

@NgModule({
  declarations: [
    AppComponent,
    BodyMapComponent // 2. Ajoute-le dans les déclarations !
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }