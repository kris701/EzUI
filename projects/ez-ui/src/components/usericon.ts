import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, signal, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { compressImage } from '../helpers/compressImage';

@Component({
    selector: 'ezui-usericon',
    imports: [
	    CommonModule,
		FormsModule,
		TuiIcon,
		TuiButton
	],
	template: `
		@let image = imgSrc();
    	@let text = altText();
		@if(image || text){
			<div class="baseUserIcon userIcon" [attr.size]="size">
				@if(image){
					<img [src]="image" draggable="false"/>
				}
				@else {
					<b class="userIconText noselect">{{ text }}</b>
				}

				@if(editable){
					@if(image){
						<button tuiButton size="xs" class="clearButton" [attr.size]="size" appearance="flat-destructive" iconStart="x" (click)="clearIcon()"></button>
					}
					<button tuiButton size="xs" class="setButton" [attr.size]="size" appearance="flat" iconStart="plus" (click)="imageSelect.click()"></button>

					<input #imageSelect type="file" accept="image/*" style="display:none;" (change)="changeIcon($event)">
				}
			</div>
		}
		@else {
			<div class="baseUserIcon userIcon" [attr.size]="size">
				<tui-icon icon="user" class="userIconText"></tui-icon>

				@if(editable){
					<button tuiButton size="xs" class="setButton" [attr.size]="size" appearance="flat" iconStart="plus" (click)="imageSelect.click()"></button>

					<input #imageSelect type="file" accept="image/*" style="display:none;" (change)="changeIcon($event)">
				}
			</div>
		}
    `,
	styles: `
		.baseUserIcon {
			display:flex;
			background-color:var(--tui-background-neutral-1-pressed);
			border-radius: 50%;
			img {
				border-radius: 50%;
			}
		}

		.userIcon[size="s"] {
			width:20px;
			height:20px;

			img {
				width:20px;
				height:20px;
			}

			.userIconText {
				font-size:10px;
			}
		}

		.userIcon[size="m"] {
			width:35px;
			height:35px;

			img {
				width:35px;
				height:35px;
			}

			.userIconText {
				font-size:15px;
			}
		}

		.userIcon[size="l"] {
			width:50px;
			height:50px;

			img {
				width:50px;
				height:50px;
			}

			.userIconText {
				font-size:25px;
			}
		}

		.userIconText {
			width:100%;
			height:100%;
			text-align: center;
			align-content:center;
		}

		.clearButton[size="s"] {
			position: absolute;
			margin-left: 15px;
			margin-top: -10px;
		}
		.clearButton[size="m"] {
			position: absolute;
			margin-left: 20px;
			margin-top: -10px;
		}
		.clearButton[size="l"] {
			position: absolute;
			margin-left: 35px;
			margin-top: -10px;
		}

		.setButton[size="s"] {
			position: absolute;
			margin-left: 15px;
			margin-top: 10px;
		}
		.setButton[size="m"] {
			position: absolute;
			margin-left: 20px;
			margin-top: 25px;
		}
		.setButton[size="l"] {
			position: absolute;
			margin-left: 35px;
			margin-top: 35px;
		}

		.noselect {
			  -webkit-touch-callout: none; /* iOS Safari */
			    -webkit-user-select: none; /* Safari */
			     -khtml-user-select: none; /* Konqueror HTML */
			       -moz-user-select: none; /* Old versions of Firefox */
			        -ms-user-select: none; /* Internet Explorer/Edge */
			            user-select: none; /* Non-prefixed version, currently
			                                  supported by Chrome, Edge, Opera and Firefox */
		}
	`
})
export class EzUIUserIcon implements OnChanges {
	@Input() name : string | null = null;
	@Input() iconBase64: string | null = null;
	@Output() iconBase64Change = new EventEmitter<string | null>();

	@Input() size: "l" | "m" | "s" = 'm';

	@Input() editable: boolean = false;

	imgSrc = signal<string | null>(null);
	altText = signal<string | null>(null);

	ngOnChanges(changes: SimpleChanges): void {
		if ((changes['name'] && changes['name'].previousValue != changes['name'].currentValue) ||
			changes['iconBase64'] && changes['iconBase64'].previousValue != changes['iconBase64'].currentValue) {
			this.update();
		}
	}

	public update() {
		if (!this.iconBase64 && this.name) {
			let split = this.name.split(' ');
			if (split.length > 1)
				this.altText.set(split[0][0] + split[1][0])
			else
				this.altText.set(split[0][0])
			this.imgSrc.set(null)
		}
		else {
			this.imgSrc.set(this.iconBase64)
			this.altText.set(null)
		}
	}

	clearIcon() {
		this.iconBase64 = "";
		this.iconBase64Change.emit(this.iconBase64)
		this.update();
	}

	async changeIcon(event : Event){
        if (event.target && 'files' in event.target)
        {
            var file = (<FileList>event.target.files)[0];
            if (file.size > 2097152)
            {
                alert("Image is too large! A maximum of 2mb images are supported")
                return;
            }
            var compressed = await compressImage(file, 0.5, 100, 100);
            var asBase64 = await this.toBase64(compressed as File);
			this.iconBase64 = <string>asBase64
			this.iconBase64Change.emit(this.iconBase64)
			this.update();
        }
	}


	toBase64(file : File){
        return new Promise((resolve, reject) => {
            var reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
        })
    }
}
