import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'formatStatName', standalone: true,  pure: true })
export class FormatStatNamePipe implements PipeTransform {
  transform(name: string): string {
    return name
      .split('-')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }
}