import { Injectable } from "@angular/core";
import { TriviaService } from "./trivia.service";
import {Howl, Howler} from 'howler';


@Injectable({
    providedIn: 'root',
})
export class SoundService {
    private soundActive: boolean = true;
    private musicVolume: number = 100;
    private sfxVolume: number = 100;
    private sounds: Record<string, Howl> = {}
    constructor(private triviaService: TriviaService){
        this.sounds['music'] = new Howl({src: ['/assets/music.mp3'], volume: this.musicVolume/200, loop:true})
        this.sounds['click'] = new Howl({src: ['/assets/click.mp3'], volume: this.sfxVolume/100})
        this.sounds['correct'] = new Howl({src: ['/assets/correct.mp3'], volume: this.sfxVolume/100})
        this.sounds['wrong'] = new Howl({src: ['/assets/wrong.mp3'], volume: this.sfxVolume/100})
        triviaService.soundActive.subscribe(sound => {
            this.soundActive = sound
            Howler.mute(!this.soundActive)
        })
        triviaService.settings.subscribe(setting => {
            this.musicVolume = setting.music
            this.sfxVolume = setting.sfx
            this.sounds['music'].volume(this.musicVolume/100)
            this.sounds['click'].volume(this.sfxVolume/100)
        })
    }

    play(sound: string): void{
        const audio = this.sounds[sound]
        if(audio){
            audio.play()
        } else {
            console.log('Could not find audio ' + sound)
        }
    }

    playClicked(): void {
        this.play('click');
    }

    playMusic(): void {
        this.play('music');
    }

    playCorrect(): void {
        this.play('correct');
    }

    playWrong(): void {
        this.play('wrong');
    }



}