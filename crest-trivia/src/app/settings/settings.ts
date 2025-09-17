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
    this.settingsForm.controls['sfx'].setValue(this.currentSettings.sfx)
    this.settingsForm.controls['music'].setValue(this.currentSettings.music)
  }

  onSubmit(): void {
    let newComp = this.settingsForm.controls['competition'].value
    let newSFX = this.settingsForm.controls['sfx'].value
    let newMusic = this.settingsForm.controls['music'].value
    if(newComp != undefined && newMusic != undefined && newSFX != undefined){
      let newSettings: Settings = {
        competition: newComp,
        sfx: newSFX,
        music: newMusic
      }
      if(this.currentSettings.name){
        newSettings.name = this.currentSettings.name
      }
      this.triviaService.updateSettings(newSettings)
    }
    this.soundService.playClicked()
  }

}
