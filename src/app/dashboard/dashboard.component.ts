import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  user: any = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadRandomUser();
  }

  loadRandomUser(): void {
    this.api.getRandomUsers().subscribe((items: any) => {
      console.log("API response:", items);
      if (items.results && items.results.length > 0) {
        this.user = items.results[0]; // ✅ one user
      }
    });
  }
}
