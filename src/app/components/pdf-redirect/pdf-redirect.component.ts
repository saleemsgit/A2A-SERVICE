import { Component,OnInit } from '@angular/core';

@Component({
  selector: 'app-pdf-redirect',
  standalone: true,
  imports: [],
  templateUrl: './pdf-redirect.component.html',
  styleUrl: './pdf-redirect.component.scss'
})
export class PdfRedirectComponent implements OnInit {

  ngOnInit(): void {
    
    window.open('/primaries/spring.pdf', '_blank');
    setTimeout(() => {
      window.history.back(); // Or use `window.history.back()` to go back to the previous page
    }, 1);
  }
}
