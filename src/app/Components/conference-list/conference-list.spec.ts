import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConferenceList } from './conference-list';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    component.today = new Date(2027, 0, 1);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the detail panel and synchronizes registrations with the selected card', async () => {
    const view: HTMLElement = fixture.nativeElement;
    const cards = view.querySelectorAll<HTMLElement>('.conf-card');
    const panel = view.querySelector<HTMLElement>('app-conf-details')!;

    expect(panel.querySelector('button')).toBeNull();
    cards[1].querySelector('button')!.click();
    await fixture.whenStable();
    expect(panel.textContent).toContain('Signals Workshop');

    panel.querySelector('button')!.click();
    await fixture.whenStable();
    expect(panel.textContent).toContain('Places disponibles : 5');
    expect(cards[1].textContent).toContain('Places restantes : 5');

    cards[2].click();
    await fixture.whenStable();
    expect(panel.textContent).toContain('Web Conference');
    expect(panel.querySelector('button')!.disabled).toBe(true);
  });
});
