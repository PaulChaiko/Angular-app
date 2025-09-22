import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, UpperCasePipe, DatePipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, UpperCasePipe, DatePipe, CurrencyPipe],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'Оренбург - Жемчужина Урала';
  userName = 'Гость';
  isLoggedIn = true;
  
  cityInfo = {
    name: 'Оренбург',
    population: 572819,
    founded: 1743,
    area: 259
  };

  attractions = [
    'Набережная реки Урал',
    'Пешеходный мост Европа-Азия', 
    'Музей истории Оренбурга',
    'Никольский собор',
    'Елизаветинские ворота'
  ];

  newAttraction = '';

  weather = {
    temperature: 20,
    description: 'облачно',
    feelsLike: 15
  };

  historicalDates = [
    { year: 1743, event: 'Основание города' },
    { year: 1773, event: 'Осада Оренбурга Пугачевым' },
    { year: 1850, event: 'Открытие первого театра' },
    { year: 1941, event: 'Эвакуация заводов в войну' }
  ];

  currentDate = new Date();

  
  addAttraction() {
    if (this.newAttraction.trim()) {
      this.attractions.push(this.newAttraction);
      this.newAttraction = '';
    }
  }

  removeAttraction(index: number) {
    this.attractions.splice(index, 1);
  }

  get cityAge(): number {
    return new Date().getFullYear() - this.cityInfo.founded;
  }
}