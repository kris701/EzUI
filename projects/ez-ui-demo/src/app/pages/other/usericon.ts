import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EzUIUserIcon } from 'EzUI';
import { SampleContainer } from "../../common/samplecontainer";

@Component({
    selector: 'app-usericon',
    imports: [
    FormsModule,
    CommonModule,
    EzUIUserIcon,
    SampleContainer
],
    template: `
	<app-samplecontainer label="Simple" html='<ezui-usericon />'>
		<ng-template #preview>
			<ezui-usericon />
		</ng-template>
	</app-samplecontainer>

	<app-samplecontainer label="Simple (With Name)" html='<ezui-usericon name="Test User"/>'>
		<ng-template #preview>
			<ezui-usericon name="Test User" />
		</ng-template>
	</app-samplecontainer>

	<app-samplecontainer label="Simple (With Icon)" html='<ezui-usericon name="Test User"/>'>
		<ng-template #preview>
			<ezui-usericon [iconBase64]="simpleLogo" />
		</ng-template>
	</app-samplecontainer>

	<app-samplecontainer label="Editable" html='<ezui-usericon name="Test User"/>'>
		<ng-template #preview>
			<ezui-usericon [(iconBase64)]="simpleLogo" [editable]="true" />
		</ng-template>
	</app-samplecontainer>

	<app-samplecontainer label="Sizes" html='<ezui-usericon />'>
		<ng-template #preview>
			<div class="flex flex-row gap-16">
				<div class="flex flex-col gap-4">
					Read Only
					<ezui-usericon size="s"/>
					<ezui-usericon size="m"/>
					<ezui-usericon size="l"/>

					<ezui-usericon size="s" name="Test User"/>
					<ezui-usericon size="m" name="Test User"/>
					<ezui-usericon size="l" name="Test User"/>

					<ezui-usericon size="s" [iconBase64]="simpleLogo"/>
					<ezui-usericon size="m" [iconBase64]="simpleLogo"/>
					<ezui-usericon size="l" [iconBase64]="simpleLogo"/>
				</div>
				<div class="flex flex-col gap-4">
					Editable
					<ezui-usericon size="s" [(iconBase64)]="logo1" [editable]="true"/>
					<ezui-usericon size="m" [(iconBase64)]="logo1" [editable]="true"/>
					<ezui-usericon size="l" [(iconBase64)]="logo1" [editable]="true"/>

					<ezui-usericon size="s" name="Test User" [(iconBase64)]="logo2" [editable]="true"/>
					<ezui-usericon size="m" name="Test User" [(iconBase64)]="logo2" [editable]="true"/>
					<ezui-usericon size="l" name="Test User" [(iconBase64)]="logo2" [editable]="true"/>

					<ezui-usericon size="s" name="Test User" [(iconBase64)]="logo3" [editable]="true"/>
					<ezui-usericon size="m" name="Test User" [(iconBase64)]="logo3" [editable]="true"/>
					<ezui-usericon size="l" name="Test User" [(iconBase64)]="logo3" [editable]="true"/>
				</div>
			</div>
		</ng-template>
	</app-samplecontainer>
    `,
    host: {
        class: 'base-view'
    }
})
export class UserIcon {
	simpleLogo = "data:image/png;base64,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";

	logo1 = "";
	logo2 = "";
	logo3 = "data:image/png;base64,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";

	binding = signal<string>("circle");
}
