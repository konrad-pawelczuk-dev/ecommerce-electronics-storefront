import { Component, input, output } from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-pagination',
  imports: [MatPaginatorModule],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {

  readonly pageInput = input<number>(1);
  readonly pageSize = input<number>(5);
  readonly pageChanged = output<PageEvent>();
  readonly length = input<number>(0);
}
