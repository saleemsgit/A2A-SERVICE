import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { MenuComponent } from './components/menu/menu.component';
import { CartComponent } from './components/cart/cart.component';
import { PaymentComponent } from './components/payment/payment.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { NewsComponent } from './components/about/news/news.component';
import { SustainabilityComponent } from './components/about/sustainability/sustainability.component';
import { CareersComponent } from './components/about/careers/careers.component';
import { CaseStudiesComponent } from './components/about/case-studies/case-studies.component';
import { InsightsComponent } from './components/about/insights/insights.component';
import { PrimariesComponent } from './components/primaries/primaries.component';
import { HowWeWorkComponent as HowWeWorkComponentPrimaries } from './components/primaries/how-we-work/how-we-work.component';
import { FoodAndMenusComponent as FoodAndMenusComponentPrimaries } from './components/primaries/food-and-menus/food-and-menus.component';
import { TermlyMenusComponent as TermlyMenusComponentPrimaries } from './components/primaries/termly-menus/termly-menus.component';
import { HowWeWorkComponent as HowWeWorkComponentSecondaries } from './components/secondaries/how-we-work/how-we-work.component';
import { FoodAndMenusComponent as FoodAndMenusComponentSecondaries } from './components/secondaries/food-and-menus/food-and-menus.component';
import { TermlyMenusComponent as TermlyMenusComponentSecondaries } from './components/secondaries/termly-menus/termly-menus.component';
import { HowWeWorkComponent as HowWeWorkComponentColleges } from './components/colleges/how-we-work/how-we-work.component';
import { FoodAndMenusComponent as FoodAndMenusComponentColleges } from './components/colleges/food-and-menus/food-and-menus.component';
import { HowWeWorkComponent as HowWeWorkComponentUniversities } from './components/universities/how-we-work/how-we-work.component';
import { FoodAndMenusComponent as FoodAndMenusComponentUniversities } from './components/universities/food-and-menus/food-and-menus.component';
import { HowWeWorkComponent as HowWeWorkComponentIndependent } from './components/independent/how-we-work/how-we-work.component';
import { FoodAndMenusComponent as FoodAndMenusComponentIndependent } from './components/independent/food-and-menus/food-and-menus.component';
import { OurApproachComponent } from './components/nutrition/our-approach/our-approach.component';
import { AllergenAwareComponent } from './components/nutrition/allergen-aware/allergen-aware.component';
import { MedicalDietsComponent } from './components/nutrition/medical-diets/medical-diets.component';
import { SecondariesComponent } from './components/secondaries/secondaries.component';
import { CollegesComponent } from './components/colleges/colleges.component';
import { UniversitiesComponent } from './components/universities/universities.component';
import { IndependentComponent } from './components/independent/independent.component';
import { NutritionComponent } from './components/nutrition/nutrition.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { PaymentPageComponent } from './components/payment-page/payment-page.component';
import { PdfRedirectComponent } from './components/pdf-redirect/pdf-redirect.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'menu', component: MenuComponent },
    { path: 'cart', component: CartComponent },
    { path: 'about-us', component: AboutComponent },
    { path: 'about-us/news', component: NewsComponent },
    { path: 'about-us/careers', component: CareersComponent },
    { path: 'about-us/sustainability', component: SustainabilityComponent },
    { path: 'about-us/case-studies', component: CaseStudiesComponent },
    { path: 'about-us/insights', component: InsightsComponent },
    { path: 'contact-us', component: ContactComponent },
    { path: 'payment', component: PaymentPageComponent },
    { path: 'gallery', component: GalleryComponent },
    { path: 'primaries', component: PrimariesComponent },
    { path: 'primaries/how-we-work', component: HowWeWorkComponentPrimaries },
    { path: 'primaries/food-menus', component: FoodAndMenusComponentPrimaries },
    { path: 'primaries/termly-menus', component: TermlyMenusComponentPrimaries },
    { path: 'secondaries', component: SecondariesComponent },
    { path: 'secondaries/how-we-work', component: HowWeWorkComponentSecondaries },
    { path: 'secondaries/food-menus', component: FoodAndMenusComponentSecondaries },
    { path: 'secondaries/termly-menus', component: TermlyMenusComponentSecondaries },
    { path: 'colleges', component: CollegesComponent },
    { path: 'colleges/how-we-work', component: HowWeWorkComponentColleges },
    { path: 'colleges/food-menus', component: FoodAndMenusComponentColleges },
    { path: 'universities', component: UniversitiesComponent },
    { path: 'universities/how-we-work', component: HowWeWorkComponentUniversities },
    { path: 'universities/food-menus', component: FoodAndMenusComponentUniversities },
    { path: 'independent', component: IndependentComponent },
    { path: 'independent/how-we-work', component: HowWeWorkComponentIndependent },
    { path: 'independent/food-menus', component: FoodAndMenusComponentIndependent },
    { path: 'nutrition', component: NutritionComponent },
    { path: 'nutrition/our-approach', component: OurApproachComponent },
    { path: 'nutrition/allergen-aware', component: AllergenAwareComponent },
    { path: 'nutrition/medical-diets', component: MedicalDietsComponent },
    { path: 'view-pdf', component: PdfRedirectComponent }
];
