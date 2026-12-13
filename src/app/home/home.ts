import { Component } from '@angular/core';

import { Accordion } from '../accordion/accordion';
import { Carousel } from '../carousel/carousel';
import { Navbar } from '../navbar/navbar';
@Component({
  imports: [Carousel, Accordion],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
