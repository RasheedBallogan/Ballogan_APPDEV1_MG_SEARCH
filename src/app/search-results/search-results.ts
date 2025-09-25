import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css'
})
export class SearchResults {
  @Input() query: string ='';

  socialMedias = [
    { title: 'Facebook', url: 'https://facebook.com', description: 'Connect with friends and share updates.' },
    { title: 'Instagram', url: 'https://instagram.com', description: 'Photo and video sharing platform.' },
    { title: 'Twitter', url: 'https://twitter.com', description: 'Real-time news and trending topics.' },
    { title: 'TikTok', url: 'https://tiktok.com', description: 'Short-form video entertainment.' },
    { title: 'LinkedIn', url: 'https://linkedin.com', description: 'Professional networking and career growth.' },
    { title: 'Snapchat', url: 'https://snapchat.com', description: 'Messaging and multimedia sharing.' },
    { title: 'YouTube', url: 'https://youtube.com', description: 'Watch and upload videos across all genres.' },
    { title: 'Reddit', url: 'https://reddit.com', description: 'Community-driven discussions and content.' }
  ];

  get filteredArticles() {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.socialMedias;
    return this.socialMedias.filter(a =>
      a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
    );
  }
}
