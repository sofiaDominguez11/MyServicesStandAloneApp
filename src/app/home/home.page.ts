import { Component } from '@angular/core';
import { IonHeader, IonText,IonToolbar, IonTitle, IonContent, IonInput, IonButton } from '@ionic/angular/standalone';
import { Usuario } from '../services/usuario';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  
  imports: [FormsModule,RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonText],
})
export class HomePage {
  username: string;
  userBirthdate: string;
  constructor(public usuario: Usuario) {
    this.username=";"
    this.userBirthdate ='';
  }
  setUsuarioName(event: any){
    this.usuario.setName(this.username);
  }
  setUsuarioBirthDate(event: any){
this.usuario.setBirthDate(this.userBirthdate);
}}
