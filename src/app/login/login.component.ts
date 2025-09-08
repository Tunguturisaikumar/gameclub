import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  showSplash = true;

  ngOnInit(): void {
    // Show splash for 2 seconds
    setTimeout(() => {
      this.showSplash = false;
    }, 2000); // 2000ms = 2 seconds
  }
}