import { Routes } from '@angular/router';
import { ContactComponent } from './contact/contact.component';
import { CoursesComponent } from './courses/courses.component';
import { HomeComponent } from './home/home.component';
import { PlacementsComponent } from './placements/placements.component';
import { ProgramsComponent } from './programs/programs.component';
import { ResourcesComponent } from './resources/resources.component';
import { WhyUsComponent } from './why-us/why-us.component';
import { BookDemoComponent } from './book-demo/book-demo.component';
import { LoginComponent } from './login/login.component';
import { StudentRegistrationComponent } from './student-registration/student-registration.component';
import { CareerComponent } from './career/career.component';

export const routes: Routes = [
  {path: 'layout',loadChildren: () => import('./layout/layout.module').then(m => m.LayoutModule)},
  {path: 'pages',loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule)},
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'student-registration', component: StudentRegistrationComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'programs', component: ProgramsComponent },
  { path: 'placements', component: PlacementsComponent },
  { path: 'why-us', component: WhyUsComponent },
  { path: 'resources', component: ResourcesComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'book-demo', component: BookDemoComponent },
  { path: 'career', component: CareerComponent },
  { path: '**', redirectTo: '' }
];
