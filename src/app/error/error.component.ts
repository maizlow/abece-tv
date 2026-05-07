import { Component, OnInit } from '@angular/core';
import { ScreenNr } from '../models/screens';
import { CurrentScreenService } from '../services/current-screen.service';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [],
  templateUrl: './error.component.html'
})
export class ErrorComponent implements OnInit {


  constructor(private currentScreenService: CurrentScreenService) {}

  async ngOnInit() {
    this.currentScreenService.setScreen(ScreenNr.Error);
  }  

}