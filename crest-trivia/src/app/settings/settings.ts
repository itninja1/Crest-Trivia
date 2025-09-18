import { Component } from '@angular/core';
import { Topbar } from '../topbar/topbar';
import { TriviaService } from '../services/trivia.service';
import Settings from '../../interfaces/settings';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { SoundService } from '../services/sound.service';

@Component({
  selector: 'app-settings',
  imports: [Topbar, CommonModule, ReactiveFormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class SettingsPage {
  constructor(private triviaService: TriviaService, private soundService: SoundService){}
  currentSettings: Settings = {competition: {code: "ALL", name: "All Leagues"}, sfx: 100, music: 100}
  competitionOptions: CompetitionOption[] = [{code: "ALL", name:"All Leagues"}]

  settingsForm = new FormGroup({
    competition: new FormControl<CompetitionOption|undefined>(this.currentSettings.competition),
    sfx: new FormControl<number>(this.currentSettings.sfx),
    music: new FormControl<number>(this.currentSettings.music)
  })
  ngOnInit(): void {
    this.triviaService.settings.subscribe(settings => this.currentSettings = settings)
    this.triviaService.competitionOptions.subscribe(options => this.competitionOptions = options)

    this.settingsForm.controls['competition'].setValue(this.competitionOptions.find(c => c.code === this.currentSettings.competition.code))
    this.settingsForm.controls['competition'].valueChanges.subscribe(newComp => {
      if(newComp){
        this.triviaService.updateSettings({
        ...this.currentSettings, competition: newComp
       });
       this.soundService.playClicked();
      }
    })

    this.settingsForm.controls['sfx'].setValue(this.currentSettings.sfx)
    this.settingsForm.controls['sfx'].valueChanges.subscribe(newSFX => {
      if(newSFX){
        this.triviaService.updateSettings({
        ...this.currentSettings, sfx: newSFX
       });
      }
    })

    this.settingsForm.controls['music'].setValue(this.currentSettings.music)
    this.settingsForm.controls['music'].valueChanges.subscribe(newMusic => {
      if(newMusic){
        this.triviaService.updateSettings({
        ...this.currentSettings, music: newMusic
       });
      }
    })
    
  }

}
