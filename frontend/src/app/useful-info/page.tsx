/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Useful Info page for Yakspirit Adventures. A comprehensive
 *              guide covering accommodation, food, weather, altitude sickness,
 *              packing list, travel logistics, safety, and cultural information
 *              for travelers planning a trek or expedition in Nepal.
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import {
  UtensilsCrossed,
  Calendar,
  Thermometer,
  Heart,
  Home,
  Plane,
  Wifi,
  ShowerHead,
  LifeBuoy,
  Bus,
  Backpack,
  Activity,
  Users,
  Shirt,
  Stethoscope,
  ShieldCheck,
  AlertTriangle,
  FileText,
  ScrollText,
  Sparkles,
  CreditCard,
  Leaf,
  BookOpen,
} from 'lucide-react';
import type { JSX, ReactNode } from 'react';

export function generateMetadata(): Metadata {
  return {
    title: `Useful Info | ${siteConfig.name}`,
    description: 'Everything you need to know about trekking in Nepal — accommodation, food, weather, altitude sickness, packing list, travel logistics, safety tips, and cultural information.',
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Useful Info | ${siteConfig.name}`,
      description: 'Comprehensive travel guide for trekking and expeditions in Nepal.',
      url: `${siteConfig.url}${Routes.USEFUL_INFO}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: DEFAULT_SEO.ogImage ?? '' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Useful Info | ${siteConfig.name}`,
      description: 'Comprehensive travel guide for trekking and expeditions in Nepal.',
      images: [DEFAULT_SEO.ogImage ?? ''],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.USEFUL_INFO}`,
    },
  };
}

interface InfoSection {
  id: string;
  title: string;
  icon: ReactNode;
  content: ReactNode;
}

function SectionHeading({ id, icon, title }: { id: string; icon: ReactNode; title: string }): JSX.Element {
  return (
    <div className="mb-3 flex items-center gap-2.5 border-b border-gray-200 pb-2">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d9991a]/10 text-[#d9991a]">
        {icon}
      </div>
      <h2 id={id} className="scroll-mt-28 text-xl font-extrabold text-navy sm:text-2xl">
        {title}
      </h2>
    </div>
  );
}

function Paragraph({ children }: { children: ReactNode }): JSX.Element {
  return <p className="font-medium mb-3 text-base leading-relaxed text-gray-700">{children}</p>;
}

function BulletList({ items }: { items: string[] }): JSX.Element {
  return (
    <ul className="mb-4 space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2 text-base text-gray-700">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9991a]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SubHeading({ children }: { children: ReactNode }): JSX.Element {
  return <h3 className="mt-4 mb-2 text-lg font-bold text-navy">{children}</h3>;
}

export default function UsefulInfoPage(): JSX.Element {
  const sections: InfoSection[] = [
    {
      id: 'accommodation-and-food',
      title: 'Accommodation and Food',
      icon: <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            As a dedicated local trek and tour agency, we will cover the issue of your accommodation and food as soon as your expedition begins. We want you to fully immerse in your adventure and form a memorable experience in Nepal.
          </Paragraph>
          <Paragraph>
            We will accommodate you in a 3-star category hotel in the tourist center of Kathmandu. We offer welcome and farewell dinner during your first and last day in Kathmandu along with complimentary breakfast till your stay in the city.
          </Paragraph>
          <Paragraph>
            During the trek, you will stay in the best available lodge or tea house in the overnight village on a twin-sharing basis. Breakfast, lunch, and dinner will be provided in tea houses along the route. You can order Dal, Vat, Tarkari (white rice-based dish with lentils and vegetables), Tsampa, Dumplings, Thukpa, etc.
          </Paragraph>
          <Paragraph>
            During our camping stay at the High Camp, our team of climbing guides and porters will set up the camp and prepare hot delicious meals three times a day.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'best-time-to-travel',
      title: 'Best Time to Travel',
      icon: <Calendar className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            The best travel time for expeditions and treks in Nepal is from March to May in spring and September to November in autumn. These months are considered the high season for trek and tours in Nepal. The skies will be clear blue and the already spectacular views will be at their best. If you have the choice, we suggest you undertake your trip in October. You have the least chance of precipitation this month and you are safer in view of the snow season.
          </Paragraph>
          <Paragraph>
            We do not recommend climbing in monsoon/summer from June to August and winter from December to February. The heavy snowfall and chilly temperatures in winter and heavy rainfall with the risk of avalanches will be quite a threat.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'weather-and-temperature',
      title: 'Weather and Temperature',
      icon: <Thermometer className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            The weather in the high mountains in Nepal is certainly unpredictable. Anytime, the high-speed wind, snowfall, and temperature drop can present challenges along the route.
          </Paragraph>
          <Paragraph>
            Generally, the winter daytime temperature can range from -21 to -5 °C and the nighttime temperature can drop to -30 degrees Celsius. The wind can blow with a high speed of 80 km/h.
          </Paragraph>
          <Paragraph>
            In spring, the daytime temperature can range from -5°C to 10°C and in autumn around 12 degrees Celsius. The summer season features a daytime temperature of around 19 degrees Celsius with 7 degrees Celsius at night.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'high-altitude-sickness',
      title: 'High Altitude Sickness',
      icon: <Heart className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            Trekking and staying at high altitudes places high demands on our bodies especially when combined with physical exertion. Due to the lower oxygen in the high mountainous air, our breathing may increase with possible hyperventilation, headaches, sleep disorders, nausea, and loss of appetite.
          </Paragraph>
          <Paragraph>
            This condition is called altitude sickness which can affect anyone: from novice trekkers to experienced climbers. However, there are some measures with which we can minimize and treat the condition of altitude sickness:
          </Paragraph>
          <BulletList
            items={[
              'Acclimatize slowly.',
              'Adapt daily stages to your fitness level.',
              'No daily stages with an altitude of more than 2000 meters.',
              'No overnight accommodation above 3000 m on the first 2-3 days.',
              'Above 3000 m, on average, do not climb more than 500 meters per day.',
              'At the first symptoms of altitude sickness, start descending immediately.',
              'Drink enough water and fluid.',
              'Avoid alcohol.',
              'Administer oxygen (in case of breathing difficulty).',
              'Take Diamox or Ibuprofen to relieve symptoms.',
            ]}
          />
        </>
      ),
    },
    {
      id: 'tea-houses',
      title: 'What Are Tea Houses in Nepal?',
      icon: <Home className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            Along the trekking route in Nepal, the enterprising villagers have built tea houses to accommodate exhausted trekkers for the night. Tea houses are essentially small mountain huts located along the hiking trails. They are generally fairly basic accommodations, comfortable, and very inexpensive.
          </Paragraph>
          <Paragraph>
            All meals are expected to be eaten wherever one sleeps, which is one of the reasons the rooms are so cheap. Teahouses also sell snacks, sweets, hot showers, and beer, and sometimes even have half-decent WiFi.
          </Paragraph>
          <Paragraph>
            The usual setup is a small room with two single beds and a shared bathroom in the hallway. The higher you go into the mountains, the simpler the accommodation and especially the sanitary facilities.
          </Paragraph>
          <Paragraph>
            Some teahouses have rooms with attached bathrooms, although there is usually a small premium for the upgrade. Blankets can be provided, but hiking with a sleeping bag is still recommended for comfort and cleanliness. As a rule, the accommodations are very full in the high season.
          </Paragraph>
          <Paragraph>
            However, they are a great place to meet other travelers, eat a home-cooked meal, warm your toes by the fire, and rest at night.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'lukla-flight',
      title: 'Lukla Flight',
      icon: <Plane className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            The Lukla flight has always been the starting point for numerous treks in Nepal including Everest, Mera Peak, Island Peak, and many more. The airport in Lukla also named Tenzing Hilary Airport has been considered one of the most thrilling airports in the world. Despite the challenges, up to 50 flights land here every day.
          </Paragraph>
          <Paragraph>
            The high air traffic especially in the high trek season of spring and autumn often caused delays or cancellations of flights to Lukla from Kathmandu. In addition, unfavorable weather condition also adds another reason for flight delays.
          </Paragraph>
          <Paragraph>
            Therefore, the Nepal Government decided to divert Lukla flights from Kathmandu to Ramechhap, Manthali Airport. This airport serves as a central hub for flights to Lukla Airport deducting a reserved day in trek for flight delays.
          </Paragraph>
          <Paragraph>
            The rerouting of flights to Manthali has helped maintain access to Lukla Airport, a key destination for trekking enthusiasts and tourists wishing to visit the Everest region. A 4-hour drive from Kathmandu will take you to Manthali airport.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'important-note',
      title: 'Important Note',
      icon: <AlertTriangle className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          Your safety is our priority concern while traveling in mountain area. Please note that your leader has the authority to amend or cancel any part of the itinerary if it is deemed necessary due to safety concerns. Every effort will be made to keep to the above itinerary; however, since this adventure entails travelling in remote mountainous regions, we cannot guarantee that we will not deviate from it. Weather conditions, health condition of a group member, unexpected natural disasters, etc., can all contribute to changes in the itinerary. The leader will try to ensure that the trip runs according to plan, but please be prepared to be flexible if required.
        </Paragraph>
      ),
    },
    {
      id: 'wifi-services',
      title: 'Wi-Fi Services',
      icon: <Wifi className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          The availability of WiFi during trekking in Nepal varies depending on the trekking route and the level of development in the region. In more popular trekking areas, such as the Annapurna, Mustang, Manaslu and Everest regions, you can easily find teahouses and lodges that offer WiFi services to trekkers. However, it&apos;s important to note that the quality and reliability of WiFi can vary significantly and charger may apply from Rs.300-Rs.500 for 24 hours.
        </Paragraph>
      ),
    },
    {
      id: 'hot-showers',
      title: 'Hot Showers',
      icon: <ShowerHead className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          Many trekking lodges along popular routes in Nepal are equipped with hot shower facilities. These facilities often utilize solar water heaters or other eco-friendly methods, offering a refreshing and invigorating experience after a day of exploration. It&apos;s essential to note that in more remote or higher-altitude regions, the availability of hot water may be limited, and the facilities might be basic. However, our team makes every effort to ensure that you have access to the best available amenities during your trek.
        </Paragraph>
      ),
    },
    {
      id: 'altitude-emergency',
      title: 'Altitude Sickness Emergency Plan',
      icon: <LifeBuoy className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            In the majestic Himalayas of Nepal, ensuring the well-being of our clients during their journey is our top priority. We kindly request our valued travelers to promptly communicate any symptoms of altitude sickness they may experience, enabling us to provide timely and vigilant monitoring. In the event that symptoms become serious, we are fully equipped to arrange a descent to lower altitudes. This descent can be facilitated through walking, the assistance of a horse, or the support of a porter, ensuring a safe transition for our clients.
          </Paragraph>
          <Paragraph>
            For urgent situations, where a rapid descent may be required, we have the option of helicopter rescue services available. These services typically operate until midday the following day, contingent upon favorable weather conditions.
          </Paragraph>
          <Paragraph>
            Moreover, certain regions along the Himalayan trail are equipped with local clinics, strategically positioned to serve as our first line of response in case of altitude-related concerns. These clinics serve as vital resources in addressing any health issues promptly and effectively.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'transportation',
      title: 'Transportation to Trekking Starting Point',
      icon: <Bus className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          There are so many trekking areas which are not connected with the domestic air route such as Langtang, Manaslu, Pikey Peak, etc. In this kind of trekking route, we need to travel by bus or jeep to the trekking starting point and back to Kathmandu same way. Due to the road conditions in the hilly areas, it takes multiple hours in the jeep or bus.
        </Paragraph>
      ),
    },
    {
      id: 'packing-list',
      title: 'Packing List',
      icon: <Backpack className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <SubHeading>Head and Eye</SubHeading>
          <BulletList items={['Sun hat', 'Fleece or wool hat (to cover ears)', 'Scarf to cover face (dust/wind)', 'Polaroid sunglasses']} />

          <SubHeading>Lower Body</SubHeading>
          <BulletList items={['Hiking shorts', 'Lightweight walking pants', 'Fleece or tracksuit pants', 'Under garments', 'Light weight thermal leggings', 'Waterproof shell pants']} />

          <SubHeading>Feet</SubHeading>
          <BulletList items={['Thin cotton inner socks', 'Thick warm wool hiking socks', 'Hiking boots', 'Flip flops', 'Trekking sticks']} />

          <SubHeading>Upper Body</SubHeading>
          <BulletList items={['Trekking T-shirts', 'Lightweight thermal tops', 'Merino / fleece long sleeve tops', 'Waterproof shell jacket', 'Down / puffer jacket']} />

          <SubHeading>Hands</SubHeading>
          <BulletList items={['Lightweight fleece gloves', 'Heavy wind/water proof gloves', 'Waterproof / wind fleece gloves']} />

          <SubHeading>Sleeping</SubHeading>
          <BulletList items={['Sleeping bag liner', 'Sleeping bag (depends on which trek you are on)']} />

          <SubHeading>Medical Kit</SubHeading>
          <BulletList items={['Diamox — please talk to your personal doctor before', 'First aid kit (we provide it)', 'Please bring other general medicines']} />

          <SubHeading>Accessories</SubHeading>
          <BulletList items={['Headlamp with spare batteries', 'Dry packs', 'Water bottle', 'Day pack 30-40 litre with waist strap and waterproof cover']} />

          <SubHeading>Toiletries & Personal Hygiene</SubHeading>
          <BulletList
            items={[
              'Quick dry towel & face cloth',
              'Shampoo & conditioner',
              'Toothbrush & paste (biodegradable)',
              'Multipurpose wipes (face & body)',
              'Deodorant',
              'Face & body moisturizer',
              'Nail cutter',
              'Clothes washing soap',
              'Toilet paper (available in most trekking shops)',
              'Anti-bacterial wipes (4x packs)',
              'Hand sanitizer',
              'Sun block face — high UV protection',
              'Lip block with UV protection',
              'Feminine hygiene products',
            ]}
          />
        </>
      ),
    },
    {
      id: 'physical-rating',
      title: 'Physical Rating',
      icon: <Activity className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            Each trip is rated based on physical demands. This rating will help you to choose a trip that is suitable to your level of fitness and maximize your enjoyment.
          </Paragraph>
          <BulletList
            items={[
              'You will have to get around on your own, up and down hotel steps and carry your own bag.',
              'Light walking and hiking that is suitable for most fitness levels.',
              'May include moderate hiking, biking, rafting, kayaking and other activities that require only an average/moderate level of fitness to enjoy.',
              'May include high altitude hiking of up to 8 hours/day or other activities that require a moderately high level of fitness.',
              'High altitude trekking or cycling, suitable for those with a high level of fitness and endurance.',
            ]}
          />
        </>
      ),
    },
    {
      id: 'group-leader',
      title: 'Group Leader & Group Size',
      icon: <Users className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <SubHeading>Group Leader</SubHeading>
          <Paragraph>
            All of our Adventure group trips are accompanied by one of our group leaders/guides. The aim of the group leader is to take the hassle out of your travels and to help you have the best trip possible. They will provide information on the places you are traveling through, offer suggestions for things to do and see, recommend great local eating venues and introduce you to our local friends. They are mostly guides in the traditional sense and so you can expect them to have a broad general knowledge of the country visited on the trip, including historical, cultural, religious and social aspects. They are locals so know the places better than most, as it&apos;s their backyard on most occasions. We also use additional guides where we think more specific knowledge will add to the enjoyment of the places we are visiting (having special cultural / religious knowledge) we think this offers the best of both worlds.
          </Paragraph>

          <SubHeading>Group Size</SubHeading>
          <Paragraph>
            Min 2 and Max 14 travelers per group unless you are in an organized &lsquo;group/club&rsquo; traveling together.
          </Paragraph>

          <SubHeading>Group Joining</SubHeading>
          <Paragraph>
            If you are a single traveler and looking into group joining, please reach out to us so we can keep you informed.
          </Paragraph>

          <SubHeading>Your Fellow Travelers</SubHeading>
          <Paragraph>
            As you travel on a group trip you will be exposed to all the pleasures and maybe some of the frustrations of traveling in a group. Your fellow travelers will probably come from all corners of the world and are likely to be of a variety of ages too. We ask you to be understanding of the various needs and preferences of your group — patience with your fellow travelers is sometimes required for the benefit of everyone&apos;s travel experience. Remember too that you have responsibilities to the group. If you are requested to be at a place at a certain time, ensure that you don&apos;t keep the rest of the group waiting. We have found the very best trips we operate are those where the dynamics within the group work well — this takes just a little effort on your part.
          </Paragraph>
          <Paragraph>
            Please note that due to privacy reasons we are unable to provide you with contact details and personal information about your fellow travelers on your trip prior to departure.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'eating',
      title: 'Eating',
      icon: <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          Energy and carbo intake with eating is a big part of traveling. Traveling with our adventures you experience the vast array of food that is available in the region. Generally, meals are not included in the trip price when there is a choice of eating options, to give you the maximum flexibility in deciding where, what and with whom to eat. It also gives you more budgeting flexibility, though generally food is cheap. Our groups tend to eat together to enable you to taste a larger variety of dishes and enjoy each other&apos;s company. There is no obligation to do this though. Your group leader will be able to suggest favourite restaurants during your trip. Included breakfasts will usually be Asian style consisting of noodles or congee (rice porridge) or bread and eggs. Vegetarians will be able to find a range of different foods, although in some areas the choice maybe limited. While trekking in remote regions food is included, plentiful and made of fresh local ingredients. For all trips please refer to the meals included and budget information for included meals and meal budgets.
        </Paragraph>
      ),
    },
    {
      id: 'transport',
      title: 'Transport',
      icon: <Bus className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <SubHeading>Domestic Flight</SubHeading>
          <BulletList
            items={[
              'Kathmandu – Pokhara: 25 min flight',
              'Pokhara – Jomsom: 20 min flight',
              'Kathmandu – Lukla: 35 min',
              'Manthali – Lukla: 18 min',
              'Kathmandu – Nepalgunj: 50 min',
            ]}
          />
          <Paragraph>
            All local flights are included in the cost of your tour unless otherwise noted. It is important that we have your passport information at the time of booking in order to process these tickets. Internal flight tickets are issued locally and will be given to you prior to the flight departure.
          </Paragraph>
          <SubHeading>Accommodation Types</SubHeading>
          <BulletList items={['Hotels at Kathmandu', 'Tea Houses in the mountain area', 'Camping at remote trekking areas']} />
        </>
      ),
    },
    {
      id: 'arrival-instructions',
      title: 'Arrival Instructions',
      icon: <Plane className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          When arriving into Tribhuvan Intl Airport in Kathmandu you will notice how small &amp; chaotic the city really is! It is about 7km from the downtown area of Thamel and the only way to get there is by taxi. You can arrange a prepaid taxi from the counter outside of the baggage hall run by the Airport Queue Taxi Service Management Committee for about 1000 Rupees (approx 8-9 USD). Please be aware of people wanting to help you with your bags as they will ask for money once you get to your taxi whether they have given physical or verbal support. If you have paid for an arrival transfer when you booked your trip our Guide/driver will be waiting for you with a with your name on it. Please check carefully once you exit the arrival hall as there seem to be hundreds of people waiting outside in the arrival area. It&apos;s a 20-30 min journey depending on the time of day and the traffic levels.
        </Paragraph>
      ),
    },
    {
      id: 'laundry',
      title: 'Laundry',
      icon: <ShowerHead className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          Laundry facilities are offered by most of our hotels in the city for a charge. There will be times when you may want to or have to do your own laundry so we suggest you bring non polluting / biodegradable soap.
        </Paragraph>
      ),
    },
    {
      id: 'tipping',
      title: 'Tipping',
      icon: <CreditCard className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          It is customary in Asia to tip service providers such as waiters, at approximately 10%, depending on the service. Tipping is expected — though not compulsory — and shows an expression of satisfaction with the people who have assisted you on your tour. Although it may not be customary to you, it is of considerable significance to the people who will take care of you during your travels. There are several times during the trip where there is opportunity to tip the local guides or drivers we use. You may do this individually, or your Tour Leader will offer to collect the money and tip as a group. A small gratuity is part of the culture in Nepal, however, there is no pressure on you to tip if you do not feel you received good service whilst on your trip. Many hotels and restaurants now have an automatic service charge by law (i.e. 10%), which is the same as tipping. You may wish to check the bill to see what has been provided for.
        </Paragraph>
      ),
    },
    {
      id: 'health',
      title: 'Health',
      icon: <Stethoscope className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            You should consult your doctor for up-to-date medical travel information well before departure. We recommend that you carry a small First Aid kit as well as any personal medical requirements. Please be aware that sometimes we are in remote areas and away from medical facilities, and for legal reasons our leaders are prohibited from administering any type of drug including headache tablets, antibiotics, etc. In Asia pharmacies tend to stock the same western drugs as you get at home but they are usually produced locally so please bring the full drug name with you when trying to purchase a prescription drug. When selecting your trip please carefully read the brochure and itinerary and assess your ability to cope with our style of travel. Please refer to the Physical ratings. Trip leader/Guide reserves the right to exclude any traveler from all or part of a trip without refund if in the reasonable opinion of our group leader they are unable to complete the itinerary without undue risk to themselves and/or the rest of the group.
          </Paragraph>
          <Paragraph>
            There are several good international clinics within Kathmandu. The Swacon International Clinic being considered the best.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'physical-preparation',
      title: 'Physical Preparation',
      icon: <Activity className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          For trekking &amp; biking the general rule is the more preparation you have done for it, the more you will enjoy it. We will be trekking/biking at high altitude but not trying to set any distance records each day. It will be demanding and time is allowed for adjustment to the altitude and hilly terrain. Trekking/Biking day packs will be needed and sufficient gear carried allowing for the possibility of extreme variations in temperature. For trekking/biking it is mostly likely bags will be transported from point to point for collection when reaching your hotel/tea house. We recommend that you undertake regular aerobic exercise in the weeks before you travel, particularly if you are not in the habit of regular exercise. Walking, jogging, swimming or riding a bike are all good ways to increase your aerobic fitness, which will allow you to enjoy the trek to its fullest.
        </Paragraph>
      ),
    },
    {
      id: 'safety',
      title: 'Safety and Security',
      icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            Many national governments provide a regularly updated advice service on safety issues involved with international travel. We recommend that you check your government&apos;s advice for their latest travel information before departure.
          </Paragraph>
          <Paragraph>
            When traveling on a group trip, please note that your group leader has the authority to amend or cancel any part of the trip itinerary if it is deemed necessary due to safety concerns. Your leader will accompany you on all included activities. During your trip you will have some free time to pursue your own interests, relax and take it easy or explore at your leisure. While your group leader will assist you with options available in a given location please note that any optional activities you undertake are not part of your itinerary, and we offer no representations about the safety of the activity or the standard of the operators running them. Please use your own good judgment when selecting an activity in your free time. Although the cities visited on tour are generally safe, there can be risks to wandering throughout any major city at night.
          </Paragraph>
          <Paragraph>
            We strongly recommend the use of a neck wallet or money belt while traveling, for the safe keeping of your passport, air tickets, travelers&apos; cheques, cash and other valuable items. Leave your valuable jewellery at home — you won&apos;t need it while traveling. Many of the hotels we use have safety deposit boxes which are the most secure way of storing your valuables. A lock is recommended for securing your luggage.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'important-notes',
      title: 'Important Notes',
      icon: <AlertTriangle className="h-5 w-5" aria-hidden="true" />,
      content: (
        <BulletList
          items={[
            'Weather conditions in the Himalayas can change rapidly and our group leader may be forced to change the trip itinerary accordingly. Travelers need to be prepared for all weather conditions.',
            'Please note this trip is operated by our experienced local staff.',
            'Water whilst biking & trekking — we advise clients to use boiled/filtered drinking water that is available whilst on the trek along the trail. In addition to this and to be on the safer side we suggest that you add some water purifying drops — which you can bring from home or are easily available locally. Use of bottled water is not recommended unless absolutely necessary.',
            'Accommodation whilst trekking can be very basic, with shared facilities at local squat style toilets.',
          ]}
        />
      ),
    },
    {
      id: 'medical-form',
      title: 'Medical Form & Participation Form',
      icon: <FileText className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <SubHeading>General Medical Information</SubHeading>
          <Paragraph>
            Who needs to complete this medical form? All travelers. Some of our trips and expeditions travel to remote areas where limited or no sophisticated medical facilities exist. Generally, our trips and expeditions are intended for travelers in reasonably good health. In the event where you have made a booking with us and subsequently are unable to complete this medical form for any reason by the final payment dates as specified in our general terms and conditions, we reserve the right to consider your booking cancelled as of the day of notification and applicable cancellations penalties will apply.
          </Paragraph>

          <SubHeading>Participation Form</SubHeading>
          <Paragraph>
            All travelers are required to sign a Participation Form on day-1 of the trip. Please note that signing the form is a prerequisite of traveling with us. The wording of this form follows:
          </Paragraph>
          <blockquote className="my-4 border-l-4 border-[#d9991a] bg-gray-50 px-4 py-3 italic text-gray-700">
            I understand that traveling with us may involve risks (and rewards) above and beyond those encountered on a more conventional holiday, and that I am undertaking an adventure trip with inherent dangers. I understand that I am traveling to geographical areas where, amongst other things, the standard of accommodation, transport, safety, hygiene, cleanliness, medical facilities, telecommunications and infrastructure development may not be of the standard I am used to at home or would find on a conventional holiday. I have read and understood the trip notes for the trip I am undertaking and have provided details of any pre-existing medical conditions I have.
          </blockquote>
          <Paragraph>
            I accept these risks and obligations and I fully assume the risks of travel. I release the company from any liabilities connected to these risks to the maximum extent permitted by law.
          </Paragraph>
        </>
      ),
    },
    {
      id: 'rules',
      title: 'A Couple of Rules',
      icon: <ScrollText className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          Illegal drugs will not be tolerated on any trips. Possessing or using drugs not only contravenes the laws of the land but also puts the rest of the group at risk. Smoking marijuana and opium is a part of local culture in some parts of the world but is not acceptable for our travelers. Our philosophy of travel is one of respect towards everyone we encounter, and in particular the local people who make the world the special place it is. The exploitation of prostitutes is completely contrary to this philosophy. Our group leader has the right to expel any member of the group if drugs are found in their possession or they use prostitutes.
        </Paragraph>
      ),
    },
    {
      id: 'travel-insurance',
      title: 'Travel Insurance',
      icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          Travel insurance is compulsory in order to participate on any of our trips. When traveling on a group trip, you will not be permitted to join the group until evidence of travel insurance has been sighted by your leader, who will take note of your insurance details. When selecting a travel insurance policy we require that at a minimum you are covered for medical expenses including emergency evacuation by land or by helicopter. We strongly recommend that the policy also covers personal liability, cancellation, curtailment and loss of luggage and personal effects. You would also need to provide us emergency contact telephone number.
        </Paragraph>
      ),
    },
    {
      id: 'responsible-travel',
      title: 'Responsible Travel',
      icon: <Leaf className="h-5 w-5" aria-hidden="true" />,
      content: (
        <>
          <Paragraph>
            Being a responsible tour operator is at the heart of what we are all about. From the start, we have been committed to offering low-impact tours that benefit traveler and host alike. While our sustainable tourism policies are constantly evolving, our commitment to socially conscious, grassroots style travel has never changed. We work with local communities, businesses and individuals to develop sustainable tourism opportunities that help local economies while minimizing negative environmental and cultural impacts.
          </Paragraph>
          <Paragraph>We would like to give you a couple of tips to start you thinking about traveling sustainably.</Paragraph>
          <BulletList
            items={[
              'Please bring rechargeable batteries, a battery charger (and plug adapter if necessary). Batteries are incredibly toxic and many places that we travel do not have proper disposal facilities. Rechargeables are best but if this is not possible we recommend that you bring any used batteries back home with you for proper disposal.',
              'Please ask before taking pictures. Just as you would not like to have a stranger come up to you and take a picture of you while sitting on your front porch either do the locals of the places that we visit. As you can imagine pictures of their children are also not appreciated.',
            ]}
          />
        </>
      ),
    },
    {
      id: 'local-dress',
      title: 'Local Dress',
      icon: <Shirt className="h-5 w-5" aria-hidden="true" />,
      content: (
        <Paragraph>
          In Asia the dress standard is more conservative than it is back home. When packing try to pick loose, lightweight, long clothing that will keep you cool in the usually hot and humid climate of Asian summers. In predominately Buddhist, Hindu and Muslim countries we ask that you dress respectfully and avoid very short shorts/skirts and singlets / tank tops when visiting temples, monasteries or mosques or other holy sites.
        </Paragraph>
      ),
    },
    {
      id: 'festivals',
      title: 'Nepal\u2019s Top Ten Festivals',
      icon: <Sparkles className="h-5 w-5" aria-hidden="true" />,
      content: (
        <BulletList
          items={[
            'Maghe Sankranti, Devghat (January)',
            'Losar, all Tibetan areas (February)',
            'Fagu Purnima (Holi) in (March)',
            'Maha Shivaratri, Pashupatinath (February/March)',
            'Balkumari Jatra, Thimi (mid-April)',
            'Bisket Jatra chariot festival, Bhaktapur (mid-April)',
            'Rato Machhendranath Festival, Patan (April/May)',
            'Indra Jatra chariot festival, Kathmandu (August/September)',
            'Dasain, nationwide (September/October)',
            'Tihar / Deepawali, nationwide (October/November)',
          ]}
        />
      ),
    },
    {
      id: 'books',
      title: 'Top Ten Books for Reading in the Mountains',
      icon: <BookOpen className="h-5 w-5" aria-hidden="true" />,
      content: (
        <BulletList
          items={[
            'Annapurna by Maurice Herzog — a mountaineering classic from 1950',
            'Into Thin Air by Jon Krakauer — an emotionally gripping story of the disastrous Everest expeditions of 1996 (then read "The Climb")',
            'The Ascent of Rum Doodle by WE Bowman — a highly enjoyable spoof of these often all-too-serious tomes',
            'Chomolungma Sings the Blues: Travels Around Everest by Ed Douglas',
            'The Snow Leopard by Peter Matthiessen',
            'Himalayan Traders by Von Fürer-Haimendorf',
            'High Religion by Sherry Ortner',
            'Everest by Walt Unsworth — the ultimate Everest reference',
            'Tenzing Norgay and the Sherpas of Everest by Tashi Tenzing — Everest and climbing from the Sherpa perspective',
            'Nepal Himalaya by WH Tillman — delightful wit from the 1950s.',
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <TrekkingStyleHero
        title="Useful Information"
        backgroundImage="/useful-info/usefull-info-banner.webp"
      />

      <section className="bg-gray-50 px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Intro card */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
            <h1 className="mb-2 text-xl font-extrabold text-navy sm:text-2xl lg:text-3xl">
              Useful Information for Your Trip
            </h1>
            <p className="font-medium text-sm sm:text-base leading-relaxed text-gray-700">
              Everything you need to know before embarking on your Himalayan adventure — from accommodation and food to altitude safety, packing essentials, travel logistics, and cultural guidelines. We&apos;ve compiled this comprehensive guide to help you prepare for a safe, comfortable, and unforgettable journey in Nepal.
            </p>
          </div>

          {/* Two-column layout: Quick navigation (left) + Content (right) */}
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Left sidebar — Quick Navigation */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 flex items-center gap-2 border-b border-gray-200 pb-3 text-sm font-extrabold uppercase tracking-wider text-navy">
                  <span className="h-1.5 w-6 rounded-full bg-[#d9991a]" />
                  Quick Navigation
                </h2>
                <nav className="space-y-1">
                  {sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-[#d9991a]/10 hover:text-[#d9991a]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#d9991a] transition-colors group-hover:bg-[#d9991a] group-hover:text-white">
                        {s.icon}
                      </span>
                      <span className="truncate">{s.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Right column — Sections */}
            <div className="space-y-8 min-w-0">
              {sections.map((section) => (
                <div
                  key={section.id}
                  className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8"
                >
                  <SectionHeading id={section.id} icon={section.icon} title={section.title} />
                  <div>{section.content}</div>
                </div>
              ))}

              {/* Footer CTA */}
              <div className="rounded-2xl border border-[#d9991a]/20 bg-[#d9991a]/5 p-4 text-center shadow-sm sm:p-6 lg:p-8">
                <h2 className="text-xl font-extrabold text-navy sm:text-2xl lg:text-3xl">Ready for your adventure?</h2>
                <p className="font-medium mx-auto mt-2 max-w-2xl text-sm sm:text-base text-gray-700">
                  Now that you have all the information you need, browse our tours and start planning your Himalayan journey today.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={Routes.TREKKING}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#d9991a] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#b37a12]"
                  >
                    Explore Treks
                  </a>
                  <a
                    href={Routes.CONTACT}
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-6 py-3 text-sm font-bold uppercase tracking-wider text-navy transition-colors hover:bg-gray-50"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
