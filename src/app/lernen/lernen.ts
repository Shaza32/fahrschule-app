import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Question, ALL_QUESTIONS } from '../questions/questions';

@Component({
  selector: 'app-lernen',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lernen.html',
  styleUrls: ['./lernen.css']
})
export class LernenComponent {
  fragen: Question[] = ALL_QUESTIONS;
  currentIndex: number = 0;
  showResult: boolean = false;

  get currentQuestion(): Question {
    return this.fragen[this.currentIndex];
  }

  goNext() {
    if (this.currentIndex < this.fragen.length - 1) {
      this.currentIndex++;
      this.showResult = false;
    }
  }

  goBack() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.showResult = false;
    }
  }

  checkAnswer() {
    this.showResult = true;
  }

  getResultText(): string {
    const correct = this.currentQuestion.answers.filter(a => a.correct).length;
    const selectedCorrect = this.currentQuestion.answers.filter(a => a.correct && a.selected).length;
    return `Du hast ${selectedCorrect} von ${correct} richtige Antwort(en) ausgewählt.`;
  }
}
