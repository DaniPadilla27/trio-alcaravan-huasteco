import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DomSanitizer,
  SafeResourceUrl
} from '@angular/platform-browser';

interface Video {
  title: string;
  type: string;
  youtubeId: string;
  url: SafeResourceUrl;
}

interface Music {
  title: string;
  duration: string;
  image: string;
  youtubeId: string;
  audioUrl: SafeResourceUrl;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // =========================
  // CONTROL GLOBAL
  // =========================

  currentVideo: string | null = null;
  currentSong: string | null = null;

  // =========================
  // VIDEOS
  // =========================

  videos: Video[] = [];

  // =========================
  // MUSICA
  // =========================

  musicList: Music[] = [];

  constructor(private sanitizer: DomSanitizer) {

    // =========================
    // VIDEOS
    // =========================

    this.videos = [
      {
        title: 'Dame un Beso y Dime Adiós',
        type: 'Video Oficial',
        youtubeId: 'Hr5pzO_HBb4',
        url: this.getVideoUrl('Hr5pzO_HBb4')
      },
      {
        title: 'La Llorona',
        type: 'Video Oficial',
        youtubeId: '4dYv1QAGQwA',
        url: this.getVideoUrl('4dYv1QAGQwA')
      },
      {
        title: 'El Son de la Negra',
        type: 'Video Oficial',
        youtubeId: '9a2xVLuxv0M',
        url: this.getVideoUrl('9a2xVLuxv0M')
      },
      {
        title: 'Huapango Alcaraván',
        type: 'En Vivo',
        youtubeId: '4KEPfyR0nFY',
        url: this.getVideoUrl('4KEPfyR0nFY')
      }
    ];

    // =========================
    // MUSICA
    // =========================

    this.musicList = [
      {
        title: 'Dame un Beso y Dime Adiós',
        duration: '3:12',
        image: 'https://img.youtube.com/vi/Hr5pzO_HBb4/hqdefault.jpg',
        youtubeId: 'Hr5pzO_HBb4',
        audioUrl: this.getAudioUrl('Hr5pzO_HBb4')
      },
      {
        title: 'La Llorona',
        duration: '2:56',
        image: 'https://img.youtube.com/vi/4dYv1QAGQwA/hqdefault.jpg',
        youtubeId: '4dYv1QAGQwA',
        audioUrl: this.getAudioUrl('4dYv1QAGQwA')
      },
      {
        title: 'El Son de la Negra',
        duration: '2:05',
        image: 'https://img.youtube.com/vi/9a2xVLuxv0M/hqdefault.jpg',
        youtubeId: '9a2xVLuxv0M',
        audioUrl: this.getAudioUrl('9a2xVLuxv0M')
      },
      {
        title: 'Huapango Alcaraván',
        duration: '2:43',
        image: 'https://img.youtube.com/vi/4KEPfyR0nFY/hqdefault.jpg',
        youtubeId: '4KEPfyR0nFY',
        audioUrl: this.getAudioUrl('4KEPfyR0nFY')
      }
    ];

  }

  // =========================
  // VIDEO URL
  // =========================

  getVideoUrl(videoId: string): SafeResourceUrl {

    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${videoId}`
    );

  }

  // =========================
  // AUDIO URL
  // =========================

  getAudioUrl(videoId: string): SafeResourceUrl {

    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${videoId}?autoplay=1`
    );

  }

  // =========================
  // PLAY VIDEO
  // =========================

  playVideo(videoId: string): void {

    // detener musica
    this.currentSong = null;

    // toggle video
    if (this.currentVideo === videoId) {
      this.currentVideo = null;
    } else {
      this.currentVideo = videoId;
    }

  }

  // =========================
  // PLAY MUSIC
  // =========================

  playMusic(videoId: string): void {

    // detener video
    this.currentVideo = null;

    // toggle musica
    if (this.currentSong === videoId) {
      this.currentSong = null;
    } else {
      this.currentSong = videoId;
    }

  }

}