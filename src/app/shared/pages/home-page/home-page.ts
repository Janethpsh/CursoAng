import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppFooter } from '../../components/app-footer/app-footer';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, AppFooter],
  templateUrl: './home-page.html',
})
export class HomePageComponent { }
