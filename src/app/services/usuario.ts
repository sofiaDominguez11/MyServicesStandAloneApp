import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Usuario {
  private name: string;
  private userBirthDate: string;
  private resultado: string;
  constructor() {
    this.name="Juan Perez";
    this.resultado='222232';
    this.userBirthDate='01/01/2000';

}
    public  getName(): string {
      return this.name;
    }
     public  getUserBirthDate(): string {
      return this.userBirthDate;
    }
    public getResultado(): string {
      return this.resultado;
    }

    public setName(name: string=""){
    this.name=name;
    }
    public setBirthDate(birthDate: string){
      if(this.dateFormatValidation(birthDate)){
        this.resultado='format invalid';
        return;
    }
    this.userBirthDate=birthDate;
  }

    public dateFormatValidation(date:string): boolean{
      return true;
}}