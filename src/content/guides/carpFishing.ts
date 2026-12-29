import type { AppLocale } from "@/i18n/routing";

import {
  defineGuideArticle,
  type GuideArticleCopy,
  type GuideArticleSource,
} from "@/data/guideArticleTypes";

type ImageKey = "handling" | "measurement";

const COPY: Record<AppLocale, GuideArticleCopy<ImageKey>> = {
  en: {
    description:
      "Carp fishing in Georgia: when carp feed, which baits work, where carp are recorded, how many hooks are allowed, the 32 cm size limit and how to handle a carp.",
    faq: [
      {
        answer:
          "From late spring to early autumn. Carp feed most actively at about 20–28 °C, eat very little below 10 °C and stop feeding at about 7 °C. In Georgia they spawn from April to September.",
        question: "When is the best season for carp?",
      },
      {
        answer:
          "Agency guides name sweetcorn, worms, bread and bread dough, boilies and pellets. Dry maize must be soaked and boiled before use.",
        question: "What is the best bait for carp?",
      },
      {
        answer:
          "In inland waters, one angler may use no more than 3 baited hooks in total. For example, you can use three rods with one baited hook on each.",
        question: "How many rods can I use for carp?",
      },
      {
        answer:
          "No. Amateur fishing in common-use waters is free and unlicensed. A private pond sets its own permission and fee.",
        question: "Do I need a licence to fish for carp?",
      },
      {
        answer:
          "Yes. Wild carp is native to the Black Sea and Caspian basins, which includes Georgia. Many lake and reservoir populations, however, come from stocking.",
        question: "Is carp native to Georgia?",
      },
    ],
    intro:
      "The common carp is one of the most popular angling fish in Georgia's fresh waters. How well it bites depends on water temperature, season and bait. Anglers must observe the hook limit and may keep only carp that meet the minimum length.",
    metaTitle: "Carp fishing in Georgia: season, bait and where to fish",
    sections: [
      {
        heading: "What should an angler know about carp?",
        paragraphs: [
          "The [common carp](cyprinus-carpio) is a large fish of the carp family. Wild stocks occur naturally only in rivers of the Black Sea, Caspian and Aral basins, and Georgia drains to both the Black Sea and the Caspian. Many lake and reservoir populations come from stocking, often of farmed mirror carp.",
          "In Georgia carp reach up to 1 m and 20 kg and mature at 3–5 years. In a temperate climate a carp needs 2–4 growing seasons to reach 1–2 kg.",
        ],
      },
      {
        heading: "When do carp bite best?",
        paragraphs: [
          "Water temperature decides how much carp eat. They feed most actively in warm water and almost stop in cold water.",
          "In spring carp leave deep water and feed in shallows that the sun warms first. In summer and early autumn they keep to shallow, weedy places, and as the water cools they move deeper. Carp are most active at dawn and dusk, but midday can also produce fish.",
        ],
        table: {
          headers: [
            "Water temperature",
            "What the carp does",
            "For the angler",
          ],
          rows: [
            [
              "Below 7 °C",
              "Stops feeding and winters in deep water",
              "Fishing rarely makes sense",
            ],
            ["7–10 °C", "Eats very little", "Look for sun-warmed shallows"],
            [
              "From 17–18 °C",
              "Spawning begins in shallow, weedy places",
              "In Georgia carp spawn 2–3 times from April to September",
            ],
            ["20–28 °C", "Feeds most actively", "The best season for carp"],
          ],
        },
      },
      {
        heading: "Where can you catch carp in Georgia?",
        paragraphs: [
          "The Georgian National Encyclopedia names Paravani, Jandari, Kumisi, Bazaleti, Paliastomi and Inkiti lakes and the Khrami, Tbilisi and Tkibuli reservoirs as the main carp fishing sites. Carp are also recorded in the Mtkvari, Alazani, Iori and Rioni and in the Shaori reservoir.",
          "The numbers vary from water to water. Surveys in 2014–2016 found no carp in Paravani or Saghamo lakes, carp in the Algeti reservoir have nearly disappeared, and in Paliastomi carp numbers have fallen because of overfishing.",
        ],
      },
      {
        heading: "Which baits catch carp?",
        list: {
          items: [
            "Canned sweetcorn: one of the best carp baits, especially in summer.",
            "Earthworms: a traditional carp bait.",
            "Bread and bread dough: bread also catches carp from the surface.",
            "Boilies and pellets: ready-made carp baits.",
            "Dry maize: soak it for about 24 hours, then boil it for 30–40 minutes.",
            "Hemp seed: soak it, then boil until the shells split.",
          ],
        },
        paragraphs: [
          "Carp feed on the bottom: they suck up sediment and pick out insect larvae, worms, molluscs and small crustaceans, as well as seeds and plants.",
          "Carp come to a regularly baited spot within a few hours to a day. Do not throw in too much groundbait: uneaten feed rots and uses up oxygen in the water, which in summer can kill fish.",
        ],
      },
      {
        heading: "How should a carp rig be set up?",
        paragraphs: [
          "For carp, agency guides recommend hooks of size 2–6 and line of about 3.5–5.5 kg (8–12 lb). A carp drops a bait at the slightest resistance, so a bottom rig with a sliding sinker usually works better than a float.",
          "With a hair rig the bait sits on a short thread next to the hook, and the carp hooks itself when it takes the bait. A fixed lead may be used only if it can slip free when it snags: otherwise a fish or bird can end up dragging it after a line break. The hook length should be weaker than the main line.",
        ],
      },
      {
        heading: "What size of carp may you keep?",
        image: "measurement",
        list: {
          items: [
            "Close the fish's mouth.",
            "Measure from the tip of the snout to the base of the tail fin.",
            "Return any carp shorter than 32 cm to the water.",
          ],
          ordered: true,
        },
        paragraphs: ["You may keep a carp only if it is at least 32 cm long."],
      },
      {
        heading: "What rules apply to carp fishing in Georgia?",
        paragraphs: [
          "Amateur fishing in common-use waters is free and requires no licence. For a private pond you need the owner's permission. The owner sets the fee.",
          "Fishing within 500 m of a dam is banned for everyone. In a protected area you may fish only where its management plan allows it.",
          "In inland waters (rivers, lakes and reservoirs), one angler may use no more than 3 baited hooks in total.",
          "Do not leave a set rod unattended: Georgian rules forbid it, and a carp can pull a rod into the water.",
          "The Technical Regulation also lists closed periods for carp: wild carp in Paravani from 15 May to 1 August and carp in Paliastomi from 1 April to 1 September. The same paragraph states that these closures do not apply to amateur and sport fishing.",
        ],
      },
      {
        heading: "How do you handle a caught carp?",
        image: "handling",
        list: {
          items: [
            "Land the carp with a large, soft-mesh landing net.",
            "Lay it on a wet unhooking mat, not on the bare ground.",
            "Touch it only with wet hands, never with a towel.",
            "Hold it low over the mat while kneeling, and never walk about with it.",
            "Use a barbless hook. If the hook is deep, cut the line close to it.",
            "Hold the carp in the water until it swims away on its own.",
          ],
          ordered: true,
        },
        paragraphs: [
          "A carp may be kept out of the water only briefly. Do not lift it by the gills or let it flap on the ground. Above 21 °C a released fish survives less well, so in hot weather handle it as briefly as possible.",
        ],
      },
      {
        heading: "Why must carp not be moved to another water?",
        paragraphs: [
          "Outside its native range the carp is one of the world's 100 worst invasive species. While feeding it stirs up sediment and uproots water plants, which changes the habitat of other fish.",
          "In Georgia the invasive [gibel carp](carassius-gibelio) spread mainly with stockings of young carp, and anglers have released carp and Chinese carps into new waters, mostly illegally. Do not move live fish from one water to another, and clean and dry your tackle between trips.",
        ],
      },
    ],
    summary:
      "Carp feed best at 20–28 °C, from late spring to early autumn, mostly at dawn and dusk. Good baits are sweetcorn, worms, bread, boilies and soaked and boiled maize. In inland waters use no more than 3 baited hooks and never leave a rod unattended. Keep only carp of at least 32 cm. Handle the fish with wet hands over a mat, and never move live fish to another water.",
    title: "Carp fishing in Georgia: season, bait, places and rules",
  },
  ka: {
    description:
      "როდის და სად იჭირება კობრი საქართველოში, რა სატყუარა გამოიყენოთ, რამდენი ნემსკავია დაშვებული, რა ზომის კობრი დაიტოვოთ და როგორ მოეპყროთ მას.",
    faq: [
      {
        answer:
          "გვიანი გაზაფხულიდან ადრეულ შემოდგომამდე. კობრი ყველაზე აქტიურად 20–28 °C-ზე იკვებება. 10 °C-ზე დაბლა ძალიან ცოტას ჭამს, 7 °C-ზე კი კვებას წყვეტს. საქართველოში კობრი აპრილიდან სექტემბრამდე ქვირითობს.",
        question: "როდის ჯობს კობრზე თევზაობა?",
      },
      {
        answer:
          "სათევზაო სამსახურების გზამკვლევების მიხედვით, კობრის დასაჭერად გამოგადგებათ დაკონსერვებული სიმინდი, ჭიაყელა, პური, პურის ცომი, ბოილები და გრანულები. დაკონსერვებული სიმინდი განსაკუთრებით კარგია ზაფხულში. ხმელი სიმინდი გამოყენებამდე დაალბეთ და მოხარშეთ.",
        question: "რომელია კობრის საუკეთესო სატყუარა?",
      },
      {
        answer:
          "შიდა წყლებში ერთ მეთევზეს სატყუარით ჯამში 3 ნემსკავის გამოყენება შეუძლია. მაგალითად, შეგიძლიათ ჩააგდოთ სამი ანკესი, თითოეულზე თითო ნემსკავით.",
        question: "რამდენი ანკესით შეიძლება კობრზე თევზაობა?",
      },
      {
        answer:
          "არა. საერთო სარგებლობის წყალსატევებში სამოყვარულო თევზაობა უფასოა და ლიცენზია არ სჭირდება. კერძო ტბორში ნებართვასა და საფასურს მფლობელი ადგენს.",
        question: "კობრზე თევზაობისთვის ლიცენზია მჭირდება?",
      },
      {
        answer:
          "დიახ. ველური კობრი შავი და კასპიის ზღვების აუზების ადგილობრივი თევზია. საქართველოს მდინარეებიც ამ აუზებს ეკუთვნის, თუმცა ბევრ ტბასა და წყალსაცავში კობრი ხელოვნურად გაუშვეს.",
        question: "კობრი საქართველოს ადგილობრივი თევზია?",
      },
    ],
    intro:
      "კობრზე თევზაობისთვის საუკეთესო დრო გვიანი გაზაფხულიდან ადრეულ შემოდგომამდეა, განსაკუთრებით გამთენიისას და შებინდებისას. კობრი ყველაზე აქტიურად მაშინ იკვებება, როცა წყლის ტემპერატურა 20–28 °C-ია. ზაფხულში ერთ-ერთი საუკეთესო სატყუარა დაკონსერვებული სიმინდია.",
    metaTitle: "კობრზე თევზაობა საქართველოში: სეზონი, სატყუარა და წესები",
    sections: [
      {
        heading: "რა უნდა იცოდეთ კობრზე?",
        paragraphs: [
          "[კობრი](cyprinus-carpio) კობრისებრთა ოჯახის დიდი თევზია და საქართველოს მტკნარ წყლებში ერთ-ერთი ყველაზე პოპულარული სათევზაო სახეობაა. ველური კობრი ბუნებრივად მხოლოდ შავი, კასპიისა და არალის ზღვების აუზების მდინარეებში ბინადრობს. საქართველოს წყლები შავი და კასპიის ზღვების აუზებს ეკუთვნის.",
          "ბევრ ტბასა და წყალსაცავში კობრი ხელოვნურად გაუშვეს. ხშირად ეს მეურნეობებში გამოზრდილი სარკისებრი კობრია.",
          "საქართველოში კობრი 1 მეტრამდე იზრდება და 20 კგ-მდე იწონის. სქესობრივად 3–5 წლის ასაკში მწიფდება. ზომიერ კლიმატში 1–2 კგ-მდე გაზრდას 2–4 სავეგეტაციო სეზონი სჭირდება.",
        ],
      },
      {
        heading: "როდის იკბინება კობრი ყველაზე კარგად?",
        paragraphs: [
          "გაზაფხულზე კობრი ღრმა წყლიდან თავთხელ ადგილებში გამოდის საკვების საძებნელად, რადგან იქ წყალს მზე ყველაზე ადრე ათბობს.",
          "ზაფხულსა და შემოდგომის დასაწყისში კობრი წყალმცენარეებით დაფარულ თავთხელ ადგილებს ირჩევს. წყალი რომ აცივდება, ისევ სიღრმეში ჩადის.",
          "კობრი ყველაზე აქტიურად გამთენიისას და შებინდებისას იკვებება, თუმცა მისი დაჭერა შუადღითაც შეიძლება.",
          "კობრის კვება წყლის ტემპერატურაზეა დამოკიდებული. წყალი რომ ცივდება, კობრი სულ უფრო ცოტას ჭამს.",
        ],
        table: {
          headers: [
            "წყლის ტემპერატურა",
            "რას აკეთებს კობრი",
            "რას ნიშნავს მეთევზისთვის",
          ],
          rows: [
            [
              "7 °C-ზე დაბლა",
              "კვებას წყვეტს და ღრმა წყალში იზამთრებს",
              "თევზაობას იშვიათად აქვს აზრი",
            ],
            [
              "7–10 °C",
              "ძალიან ცოტას ჭამს",
              "კობრი მზით გამთბარ თავთხელ ადგილებში ეძებეთ",
            ],
            [
              "17–18 °C-დან",
              "თავთხელ, მცენარეებით დაფარულ ადგილებში ქვირითობას იწყებს",
              "საქართველოში კობრი აპრილიდან სექტემბრამდე 2–3-ჯერ ქვირითობს",
            ],
            [
              "20–28 °C",
              "ყველაზე აქტიურად იკვებება",
              "კობრზე თევზაობის საუკეთესო დრო",
            ],
          ],
        },
      },
      {
        heading: "სად შეიძლება კობრის დაჭერა საქართველოში?",
        paragraphs: [
          "საქართველოს ეროვნული ენციკლოპედიის მიხედვით, კობრს ძირითადად ფარავნის, ჯანდარის, კუმისის, ბაზალეთის, პალიასტომისა და ინკითის ტბებში იჭერენ, აგრეთვე ხრამის, თბილისისა და ტყიბულის წყალსაცავებში.",
          "კობრი აღრიცხულია მტკვარში, ალაზანში, იორსა და რიონში, აგრეთვე შაორის წყალსაცავში.",
          "ფარავნისა და საღამოს ტბებში კობრი ადრე ბინადრობდა, თუმცა 2014–2016 წლებში ჩატარებული კვლევებისას მკვლევრებმა იქ კობრი ვეღარ იპოვეს.",
          "ალგეთის წყალსაცავში კობრი თითქმის გაქრა. პალიასტომში მისი რაოდენობა გადაჭარბებული ჭერის გამო შემცირდა.",
        ],
      },
      {
        heading: "რა სატყუარაზე იჭერენ კობრს?",
        list: {
          items: [
            "დაკონსერვებული სიმინდი კობრის ერთ-ერთი საუკეთესო სატყუარაა, განსაკუთრებით ზაფხულში.",
            "ჭიაყელა კობრის ტრადიციული სატყუარაა.",
            "გამოგადგებათ პურიც და პურის ცომიც. პურით კობრს წყლის ზედაპირზეც იჭერენ.",
            "ბოილები და გრანულები კობრისთვის განკუთვნილი მზა სატყუარებია.",
            "ხმელი სიმინდი დაახლოებით 24 საათით დაალბეთ, შემდეგ 30–40 წუთი ხარშეთ.",
            "კანაფის თესლი დაალბეთ და ხარშეთ, სანამ ნაჭუჭი არ გასკდება.",
          ],
        },
        paragraphs: [
          "კობრი საკვებს ძირითადად ფსკერზე ეძებს. ლამს ისრუტავს და მისგან მწერების ლარვებს, ჭიებს, მოლუსკებსა და წვრილ კიბოსნაირებს არჩევს. თესლსა და მცენარეებსაც ჭამს.",
          "თუ ერთსა და იმავე ადგილას საკვებს რეგულარულად ყრით, კობრის გამოჩენამდე შეიძლება რამდენიმე საათიდან ერთ დღემდე გავიდეს.",
          "მისატყუებლად ზედმეტ საკვებს ნუ ჩაყრით. შეუჭმელი საკვები წყალში ლპება და ჟანგბადის რაოდენობა მცირდება. ზაფხულში ამის გამო თევზი შეიძლება დაიხოცოს.",
        ],
      },
      {
        heading: "როგორ ავაწყოთ ანკესი კობრზე?",
        paragraphs: [
          "სათევზაო სამსახურების გზამკვლევების მიხედვით, კობრზე თევზაობისთვის გამოგადგებათ №2–6 ნემსკავი და ძაფი, რომელიც დაახლოებით 3,5–5,5 კგ დატვირთვას უძლებს.",
          "კობრი სატყუარას მაშინვე აგდებს, როგორც კი ოდნავ წინააღმდეგობას იგრძნობს. ამიტომ ტივტივიან ანკესს ხშირად ფსკერული ანკესი სჯობს, რომელსაც მოძრავი ტყვია აქვს.",
          "კობრზე თევზაობისას იყენებენ ე.წ. თმის მონტაჟსაც. სატყუარას ნემსკავის გვერდით, მოკლე ძაფზე ამაგრებენ. კობრი სატყუარას ყლაპავს და ნემსკავზე თავისით წამოეგება.",
          "უძრავი ტყვია მხოლოდ მაშინ გამოიყენეთ, თუ გაჩხირვისას თავისუფლდება. ძაფი რომ გაწყდეს, ტყვია თევზს ან ფრინველს მიბმული არ უნდა დარჩეს. სადავე ძაფი მთავარ ძაფზე სუსტი უნდა იყოს.",
        ],
      },
      {
        heading: "რა ზომის კობრის დატოვება შეიძლება?",
        image: "measurement",
        list: {
          items: [
            "თევზს პირი დაუხურეთ.",
            "გაზომეთ მანძილი დინგის წვეროდან კუდის ფარფლის დასაწყისამდე.",
            "თუ კობრი 32 სმ-ზე პატარაა, წყალში დააბრუნეთ.",
          ],
          ordered: true,
        },
        paragraphs: [
          "კობრი რომ დაიტოვოთ, მისი სიგრძე სულ მცირე 32 სმ უნდა იყოს.",
        ],
      },
      {
        heading: "რა წესები მოქმედებს კობრზე თევზაობისას?",
        paragraphs: [
          "საერთო სარგებლობის წყალსატევებში სამოყვარულო თევზაობა უფასოა და ლიცენზია არ გჭირდებათ. კერძო ტბორში თევზაობისთვის მფლობელის ნებართვა დაგჭირდებათ. საფასურსაც მფლობელი ადგენს.",
          "კაშხლიდან 500 მეტრის ფარგლებში თევზაობა ყველასთვის აკრძალულია. დაცულ ტერიტორიაზე თევზაობა მხოლოდ იქ შეიძლება, სადაც ამას დაცული ტერიტორიის მენეჯმენტის გეგმა უშვებს.",
          "შიდა წყლებში (მდინარეებში, ტბებსა და წყალსაცავებში) ერთ მეთევზეს სატყუარით ჯამში 3 ნემსკავის გამოყენება შეუძლია.",
          "ჩაგდებული ანკესი უყურადღებოდ არ დატოვოთ. ამას საქართველოში მოქმედი თევზაობის წესები კრძალავს. თანაც კობრს ანკესის წყალში ჩათრევაც შეუძლია.",
          "ტექნიკური რეგლამენტით ფარავანში ველური კობრის ჭერა 15 მაისიდან 1 აგვისტომდე იკრძალება, პალიასტომში კი კობრის ჭერა 1 აპრილიდან 1 სექტემბრამდეა აკრძალული. იმავე პუნქტის თანახმად, ეს ვადები სამოყვარულო და სპორტულ თევზაობაზე არ ვრცელდება.",
        ],
      },
      {
        heading: "როგორ მოვეპყროთ დაჭერილ კობრს?",
        image: "handling",
        list: {
          items: [
            "კობრი წყლიდან დიდი, რბილბადიანი ამოსაყვანი ბადით ამოიყვანეთ.",
            "კობრი სველ საფენზე დააწვინეთ. პირდაპირ მიწაზე ნუ დადებთ.",
            "თევზს მხოლოდ სველი ხელით შეეხეთ. პირსახოცი არ გამოიყენოთ.",
            "დაიჩოქეთ და კობრი საფენის თავზე, მცირე სიმაღლეზე დაიჭირეთ. თევზით ხელში ნუ გაივლით.",
            "გამოიყენეთ უწვერო ნემსკავი. თუ თევზს ნემსკავი ღრმად აქვს ჩაყლაპული, ძაფი ნემსკავთან ახლოს გადაჭერით.",
            "კობრი წყალში დაიჭირეთ, სანამ ძალას არ მოიკრებს და თავისით არ გაცურავს.",
          ],
          ordered: true,
        },
        paragraphs: [
          "კობრი წყლის გარეთ რაც შეიძლება მცირე ხნით გააჩერეთ. ლაყუჩებით არ აწიოთ და მიწაზე ფართხალი არ აცალოთ.",
          "თუ წყლის ტემპერატურა 21 °C-ს აღემატება, წყალში დაბრუნებულ თევზს გადარჩენის ნაკლები შანსი აქვს. ამიტომ ცხელ ამინდში კობრს რაც შეიძლება მცირე ხნით შეეხეთ.",
        ],
      },
      {
        heading: "რატომ არ უნდა გადაიყვანოთ კობრი სხვა წყალსატევში?",
        paragraphs: [
          "თავისი ბუნებრივი არეალის გარეთ კობრი მსოფლიოს 100 ყველაზე საშიშ ინვაზიურ სახეობას შორისაა. კვებისას ის ლამს ამღვრევს და წყალმცენარეებს ძირიანად გლეჯს. ეს სხვა თევზების საბინადრო გარემოს ცვლის.",
          "კობრთან ერთად ახალ წყალსატევში შეიძლება სხვა თევზიც მოხვდეს. საქართველოში ინვაზიური [ვერცხლისფერი კარჩხანა](carassius-gibelio) ძირითადად ასე გავრცელდა. როცა ტბებსა და წყალსაცავებში კობრის ლიფსიტებს უშვებდნენ, მათთან ერთად წყალში კარჩხანაც ხვდებოდა.",
          "ახალ წყალსატევებში კობრი და ჩინური კობრები თავად მეთევზეებმაც გაუშვეს, უმეტესად უკანონოდ.",
          "ცოცხალი თევზი ერთი წყალსატევიდან მეორეში არ გადაიყვანოთ. ყოველი თევზაობის შემდეგ სათევზაო აღჭურვილობა გაასუფთავეთ და გააშრეთ.",
        ],
      },
    ],
    summary:
      "კობრზე თევზაობისთვის საუკეთესო დრო გვიანი გაზაფხულიდან ადრეულ შემოდგომამდეა. კობრი ყველაზე აქტიურად 20–28 °C-ზე იკვებება, უმეტესად გამთენიისას და შებინდებისას. კარგი სატყუარაა დაკონსერვებული სიმინდი, ჭიაყელა, პური, ბოილები და წინასწარ დალბობილი და მოხარშული ხმელი სიმინდი. შიდა წყლებში სატყუარით ჯამში 3-ზე მეტი ნემსკავი არ გამოიყენოთ და ანკესი უყურადღებოდ არ დატოვოთ. 32 სმ-ზე პატარა კობრი წყალში დააბრუნეთ. თევზს მხოლოდ სველი ხელით, საფენის თავზე შეეხეთ. ცოცხალი თევზი სხვა წყალსატევში არ გადაიყვანოთ.",
    title: "კობრზე თევზაობა საქართველოში: სეზონი, ადგილები, სატყუარა და წესები",
  },
  ru: {
    description:
      "Ловля карпа в Грузии: когда карп кормится, на что клюёт, где он встречается, сколько крючков разрешено, минимальный размер 32 см и как обращаться с пойманной рыбой.",
    faq: [
      {
        answer:
          "С конца весны до начала осени. Активнее всего карп кормится при 20–28 °C, ниже 10 °C ест очень мало, а около 7 °C перестаёт кормиться. В Грузии он нерестится с апреля по сентябрь.",
        question: "Когда лучший сезон для ловли карпа?",
      },
      {
        answer:
          "Руководства рыболовных служб называют консервированную кукурузу, червей, хлеб и хлебное тесто, бойлы и пеллеты. Сухую кукурузу перед ловлей нужно замочить и сварить.",
        question: "На какую наживку лучше ловить карпа?",
      },
      {
        answer:
          "Во внутренних водах одному рыболову разрешено использовать в общей сложности не более 3 крючков с наживкой. Например, можно поставить три удочки с одним крючком на каждой.",
        question: "Сколько удочек можно ставить на карпа?",
      },
      {
        answer:
          "Нет. Любительская рыбалка в водоёмах общего пользования бесплатна и не требует лицензии. На частном пруду разрешение и плату устанавливает владелец.",
        question: "Нужна ли лицензия для ловли карпа?",
      },
      {
        answer:
          "Да. Дикий сазан — аборигенная рыба бассейнов Чёрного и Каспийского морей, к которым относится Грузия. Однако во многих озёрах и водохранилищах карп появился благодаря зарыблению.",
        question: "Карп — местная рыба Грузии?",
      },
    ],
    intro:
      "Карп — одна из самых популярных рыб для ловли в пресных водах Грузии. Клёв зависит от температуры воды, сезона и наживки. Рыболовы обязаны соблюдать ограничение на количество крючков. Оставлять себе можно только карпа, достигшего минимально допустимой длины.",
    metaTitle: "Ловля карпа в Грузии: сезон, наживка и где ловить",
    sections: [
      {
        heading: "Что рыболову нужно знать о карпе?",
        paragraphs: [
          "[Карп](cyprinus-carpio) — крупная рыба семейства карповых. Дикие популяции естественно обитают только в реках бассейнов Чёрного, Каспийского и Аральского морей, а воды Грузии относятся к бассейнам Чёрного и Каспийского морей. Во многих озёрах и водохранилищах карп появился благодаря зарыблению, часто это выращенный на фермах зеркальный карп.",
          "В Грузии карп достигает 1 м и 20 кг и созревает в 3–5 лет. В умеренном климате до 1–2 кг он растёт 2–4 вегетационных сезона.",
        ],
      },
      {
        heading: "Когда карп клюёт лучше всего?",
        paragraphs: [
          "Сколько карп ест, зависит от температуры воды. В тёплой воде он кормится активнее всего, в холодной почти перестаёт.",
          "Весной карп выходит из глубины и кормится на мелководье, которое солнце прогревает первым. Летом и в начале осени держится на мелких заросших местах, а с охлаждением воды уходит глубже. Активнее всего карп на рассвете и в сумерках, но клевать может и днём.",
        ],
        table: {
          headers: [
            "Температура воды",
            "Что делает карп",
            "Что это значит для рыболова",
          ],
          rows: [
            [
              "Ниже 7 °C",
              "Перестаёт кормиться и зимует на глубине",
              "Ловить почти бесполезно",
            ],
            ["7–10 °C", "Ест очень мало", "Ищите прогретое солнцем мелководье"],
            [
              "От 17–18 °C",
              "Начинает нереститься на мелких заросших местах",
              "В Грузии карп нерестится 2–3 раза с апреля по сентябрь",
            ],
            [
              "20–28 °C",
              "Кормится активнее всего",
              "Лучшее время для ловли карпа",
            ],
          ],
        },
      },
      {
        heading: "Где ловить карпа в Грузии?",
        paragraphs: [
          "По данным Национальной энциклопедии Грузии, главные места ловли карпа — озёра Паравани, Джандари, Кумиси, Базалети, Палиастоми и Инкити, а также Храмское, Тбилисское и Ткибульское водохранилища. Карп отмечен в Куре, Алазани, Иори и Риони и в Шаорском водохранилище.",
          "Численность в разных водоёмах сильно различается. Обследования 2014–2016 годов не нашли карпа в озёрах Паравани и Сагамо, в Алгетском водохранилище он почти исчез, а в Палиастоми его стало меньше из-за перелова.",
        ],
      },
      {
        heading: "На какую наживку ловят карпа?",
        list: {
          items: [
            "Консервированная кукуруза: одна из лучших наживок на карпа, особенно летом.",
            "Дождевые черви: традиционная наживка на карпа.",
            "Хлеб и хлебное тесто: на хлеб карпа ловят и с поверхности.",
            "Бойлы и пеллеты: готовые карповые наживки.",
            "Сухая кукуруза: замочите примерно на 24 часа, затем варите 30–40 минут.",
            "Конопляное семя: замочите и варите, пока не лопнет оболочка.",
          ],
        },
        paragraphs: [
          "Карп кормится у дна: он засасывает ил и выбирает из него личинок насекомых, червей, моллюсков и мелких ракообразных, а также семена и растения.",
          "К месту, которое регулярно подкармливают, карп подходит за несколько часов или за сутки. Не бросайте слишком много прикормки: несъеденный корм гниёт и расходует кислород в воде, а летом это может погубить рыбу.",
        ],
      },
      {
        heading: "Как собрать снасть на карпа?",
        paragraphs: [
          "Руководства рыболовных служб советуют для карпа крючки №2–6 и леску прочностью около 3,5–5,5 кг (8–12 фунтов). Карп бросает наживку при малейшем сопротивлении, поэтому донная снасть со скользящим грузом обычно лучше поплавка.",
          "В волосяной оснастке наживка сидит на коротком волосе рядом с крючком, и карп засекается сам, когда берёт её. Глухой груз можно использовать, только если он освобождается при зацепе: иначе после обрыва рыба или птица может тащить его за собой. Поводок должен быть слабее основной лески.",
        ],
      },
      {
        heading: "Карпа какого размера можно оставить?",
        image: "measurement",
        list: {
          items: [
            "Закройте рыбе рот.",
            "Измерьте длину от кончика рыла до основания хвостового плавника.",
            "Если карп короче 32 см, верните его в воду.",
          ],
          ordered: true,
        },
        paragraphs: ["Оставить можно карпа длиной не менее 32 см."],
      },
      {
        heading: "Какие правила действуют при ловле карпа в Грузии?",
        paragraphs: [
          "Любительская рыбалка в водоёмах общего пользования бесплатна и не требует лицензии. Для ловли в частном пруду нужно разрешение владельца. Он же устанавливает плату.",
          "Ближе 500 м к плотине ловить запрещено всем. На охраняемой территории рыбачить можно только там, где это допускает план управления территорией.",
          "Во внутренних водах (реках, озёрах и водохранилищах) одному рыболову разрешено использовать в общей сложности не более 3 крючков с наживкой.",
          "Не оставляйте снасть без присмотра: правила Грузии это запрещают, а карп может утащить удочку в воду.",
          "В Техническом регламенте указаны и запретные сроки для карпа: для дикого сазана на Паравани с 15 мая по 1 августа и для карпа на Палиастоми с 1 апреля по 1 сентября. В том же пункте сказано, что эти сроки не распространяются на любительский и спортивный лов.",
        ],
      },
      {
        heading: "Как обращаться с пойманным карпом?",
        image: "handling",
        list: {
          items: [
            "Вываживайте карпа в большой подсак с мягкой сеткой.",
            "Кладите его на мокрый карповый мат, а не на голую землю.",
            "Касайтесь только мокрыми руками, без полотенца.",
            "Держите рыбу низко над матом, стоя на коленях, и не ходите с ней.",
            "Используйте крючок без бородки. Если крючок сидит глубоко, обрежьте леску у самого крючка.",
            "Держите карпа в воде, пока он сам не уплывёт.",
          ],
          ordered: true,
        },
        paragraphs: [
          "Держать карпа без воды можно лишь недолго. Не поднимайте его за жабры и не давайте биться о землю. При воде теплее 21 °C отпущенная рыба выживает хуже, поэтому в жару сократите возню с ней до минимума.",
        ],
      },
      {
        heading: "Почему нельзя переносить карпа в другой водоём?",
        paragraphs: [
          "За пределами естественного ареала карп входит в число 100 самых опасных инвазивных видов мира. Кормясь, он взмучивает ил и вырывает водные растения, меняя среду обитания других рыб.",
          "В Грузии инвазивный [серебряный карась](carassius-gibelio) распространился в основном вместе с зарыблением молодью карпа, а рыболовы выпускали карпа и дальневосточных растительноядных рыб в новые водоёмы, чаще всего незаконно. Не переносите живую рыбу из одного водоёма в другой и между поездками очищайте и сушите снасти.",
        ],
      },
    ],
    summary:
      "Лучше всего карп кормится при 20–28 °C, с конца весны до начала осени, чаще на рассвете и в сумерках. Хорошие наживки — кукуруза, черви, хлеб, бойлы и замоченная и сваренная сухая кукуруза. Во внутренних водах используйте не больше 3 крючков с наживкой и не оставляйте удочку без присмотра. Оставляйте только карпа от 32 см. Берите рыбу мокрыми руками над матом и не переносите живую рыбу в другой водоём.",
    title: "Ловля карпа в Грузии: сезон, наживка, места и правила",
  },
  tr: {
    description:
      "Gürcistan'da sazan avı: sazan ne zaman beslenir, hangi yemle tutulur, nerede bulunur, kaç iğneye izin verilir, 32 cm asgari boy ve yakalanan balığa nasıl davranılır.",
    faq: [
      {
        answer:
          "Geç ilkbahardan erken sonbahara kadar. Sazan en aktif 20–28 °C'de beslenir, 10 °C'nin altında çok az yer ve yaklaşık 7 °C'de beslenmeyi bırakır. Gürcistan'da nisandan eylüle kadar yumurtlar.",
        question: "Sazan avı için en iyi mevsim hangisi?",
      },
      {
        answer:
          "Balıkçılık kurumlarının rehberleri konserve mısır, solucan, ekmek ve ekmek hamuru, boilie ve pelet sayar. Kuru mısır kullanmadan önce ıslatılıp haşlanmalıdır.",
        question: "Sazan için en iyi yem hangisi?",
      },
      {
        answer:
          "İç sularda bir balıkçı toplamda en fazla 3 yemli iğne kullanabilir. Örneğin her birinde birer yemli iğne bulunan üç olta kullanabilirsiniz.",
        question: "Sazan için kaç olta kullanabilirim?",
      },
      {
        answer:
          "Hayır. Ortak kullanım sularında amatör balıkçılık ücretsizdir ve lisans gerektirmez. Özel bir göletin izin ve ücretini sahibi belirler.",
        question: "Sazan avı için lisans gerekir mi?",
      },
      {
        answer:
          "Evet. Yabani sazan, Gürcistan'ın da dahil olduğu Karadeniz ve Hazar havzalarının yerli balığıdır. Ancak birçok göl ve barajdaki sazanlar balık bırakmayla gelmiştir.",
        question: "Sazan Gürcistan'ın yerli balığı mı?",
      },
    ],
    intro:
      "Sazan, Gürcistan'ın tatlı sularında en sevilen av balıklarından biridir. Ne kadar iyi yem aldığı su sıcaklığına, mevsime ve yeme bağlıdır. Balıkçılar iğne sayısı sınırına uymalı ve yalnızca asgari boya ulaşmış sazanları alıkoymalıdır.",
    metaTitle: "Gürcistan'da sazan avı: mevsim, yem ve av yerleri",
    sections: [
      {
        heading: "Balıkçı sazan hakkında ne bilmeli?",
        paragraphs: [
          "[Sazan](cyprinus-carpio), sazangiller familyasından iri bir balıktır. Yabani stoklar doğal olarak yalnızca Karadeniz, Hazar ve Aral havzalarının nehirlerinde bulunur; Gürcistan'ın suları Karadeniz ve Hazar havzalarına aittir. Birçok göl ve barajdaki sazanlar balık bırakmayla gelmiştir, bunlar çoğu zaman çiftlikte yetiştirilmiş aynalı sazandır.",
          "Gürcistan'da 1 m boya ve 20 kg ağırlığa ulaşır, 3–5 yaşında olgunlaşır. Ilıman iklimde 1–2 kg'a ulaşması 2–4 büyüme mevsimi sürer.",
        ],
      },
      {
        heading: "Sazan en iyi ne zaman yem alır?",
        paragraphs: [
          "Sazanın ne kadar yediğini su sıcaklığı belirler. Ilık suda en aktif beslenir, soğuk suda neredeyse bırakır.",
          "İlkbaharda sazan derin sudan çıkar ve güneşin ilk ısıttığı sığlıklarda beslenir. Yazın ve erken sonbaharda sığ, otlu yerlerde durur, su soğudukça derine iner. Sazan en aktif şafakta ve alacakaranlıkta olur, ama öğle saatleri de balık verebilir.",
        ],
        table: {
          headers: ["Su sıcaklığı", "Sazan ne yapar", "Balıkçı için anlamı"],
          rows: [
            [
              "7 °C'nin altı",
              "Beslenmeyi bırakır ve derin suda kışlar",
              "Avlanmak nadiren anlamlıdır",
            ],
            ["7–10 °C", "Çok az yer", "Güneşle ısınmış sığlıkları arayın"],
            [
              "17–18 °C'den itibaren",
              "Sığ, otlu yerlerde yumurtlamaya başlar",
              "Gürcistan'da sazan nisandan eylüle 2–3 kez yumurtlar",
            ],
            ["20–28 °C", "En aktif beslenir", "Sazan avı için en iyi dönem"],
          ],
        },
      },
      {
        heading: "Gürcistan'da sazan nerede tutulur?",
        paragraphs: [
          "Gürcistan Ulusal Ansiklopedisi'ne göre sazan avının başlıca yerleri Paravani, Jandari, Kumisi, Bazaleti, Paliastomi ve İnkiti gölleri ile Khrami, Tiflis ve Tkibuli barajlarıdır. Sazan ayrıca Kura, Alazani, İori ve Rioni nehirlerinde ve Shaori barajında kayıtlıdır.",
          "Sazan sayısı sudan suya çok değişir. 2014–2016 araştırmaları Paravani ve Saghamo göllerinde sazan bulamadı, Algeti barajında sazan neredeyse yok oldu ve Paliastomi'de aşırı avlanma yüzünden azaldı.",
        ],
      },
      {
        heading: "Sazan hangi yemle tutulur?",
        list: {
          items: [
            "Konserve mısır: özellikle yazın en iyi sazan yemlerinden biridir.",
            "Toprak solucanı: geleneksel bir sazan yemidir.",
            "Ekmek ve ekmek hamuru: ekmekle sazan yüzeyden de tutulur.",
            "Boilie ve pelet: hazır sazan yemleridir.",
            "Kuru mısır: yaklaşık 24 saat ıslatın, sonra 30–40 dakika haşlayın.",
            "Kenevir tohumu: ıslatın, sonra kabuğu çatlayana kadar haşlayın.",
          ],
        },
        paragraphs: [
          "Sazan dipte beslenir: çamuru emer ve içinden böcek larvalarını, solucanları, yumuşakçaları ve küçük kabukluları, ayrıca tohum ve bitkileri seçer.",
          "Düzenli yemlenen bir yere sazan birkaç saat ile bir gün içinde gelir. Fazla yem atmayın: yenmeyen yem çürür ve sudaki oksijeni tüketir, bu da yazın balık ölümlerine yol açabilir.",
        ],
      },
      {
        heading: "Sazan takımı nasıl kurulur?",
        paragraphs: [
          "Balıkçılık kurumlarının rehberleri sazan için 2–6 numara iğne ve yaklaşık 3,5–5,5 kg (8–12 lb) dayanımlı misina önerir. Sazan en küçük dirençte yemi bırakır, bu yüzden kayar kurşunlu dip takımı genellikle şamandıradan daha iyi sonuç verir.",
          "Saç (hair) takımında yem iğnenin yanında kısa bir ipe takılır ve sazan yemi alınca kendiliğinden iğnelenir. Sabit kurşun ancak takıldığında serbest kalabiliyorsa kullanılmalıdır; yoksa misina koptuğunda bir balık ya da kuş onu sürüklemek zorunda kalabilir. Köstek, ana misinadan zayıf olmalıdır.",
        ],
      },
      {
        heading: "Hangi boydaki sazan alıkonabilir?",
        image: "measurement",
        list: {
          items: [
            "Balığın ağzını kapatın.",
            "Burun ucundan kuyruk yüzgecinin başladığı yere kadar ölçün.",
            "Boyu 32 cm'den kısa olan sazanı suya geri bırakın.",
          ],
          ordered: true,
        },
        paragraphs: ["Alıkoyacağınız sazanın boyu en az 32 cm olmalıdır."],
      },
      {
        heading: "Gürcistan'da sazan avında hangi kurallar geçerlidir?",
        paragraphs: [
          "Ortak kullanıma açık sularda amatör balıkçılık ücretsizdir ve lisans gerektirmez. Özel göletlerde gölet sahibinin izni gerekir. Ücreti de gölet sahibi belirler.",
          "Baraj gövdesine 500 m'den daha yakın yerlerde avlanmak herkese yasaktır. Korunan alanlarda yalnızca alanın yönetim planının izin verdiği yerlerde avlanılabilir.",
          "İç sularda (akarsularda, göllerde ve baraj göllerinde) bir balıkçı toplamda en fazla 3 yemli iğne kullanabilir.",
          "Kurulu oltayı başıboş bırakmayın: Gürcistan kuralları bunu yasaklar ve sazan oltayı suya çekebilir.",
          "Teknik Yönetmeliğe göre Paravani'de yabani sazan avı 15 Mayıs–1 Ağustos, Paliastomi'de sazan avı 1 Nisan–1 Eylül tarihleri arasında yasaktır. Aynı fıkraya göre bu yasaklar amatör ve sportif balıkçılığa uygulanmaz.",
        ],
      },
      {
        heading: "Yakalanan sazana nasıl davranılır?",
        image: "handling",
        list: {
          items: [
            "Sazanı geniş, yumuşak ağlı bir kepçeyle alın.",
            "Çıplak toprağa değil, ıslak bir sazan minderine koyun.",
            "Yalnızca ıslak elle dokunun, asla havluyla tutmayın.",
            "Diz çökerek minderin hemen üstünde alçakta tutun ve onunla dolaşmayın.",
            "Dikensiz iğne kullanın. İğne derindeyse misinayı iğneye yakın kesin.",
            "Sazanı kendi yüzüp gidene kadar suyun içinde tutun.",
          ],
          ordered: true,
        },
        paragraphs: [
          "Sazan sudan ancak kısa süre çıkarılmalıdır. Solungaçlarından kaldırmayın ve yerde çırpınmasına izin vermeyin. Su 21 °C'nin üzerindeyken bırakılan balığın hayatta kalma şansı düşer, bu yüzden sıcak havada elinizde tutma süresini en aza indirin.",
        ],
      },
      {
        heading: "Sazan neden başka bir suya taşınmamalı?",
        paragraphs: [
          "Doğal yayılış alanı dışında sazan, dünyanın en zararlı 100 istilacı türü arasındadır. Beslenirken çamuru bulandırır ve su bitkilerini kökünden söker, bu da diğer balıkların yaşam alanını değiştirir.",
          "Gürcistan'da istilacı [gümüşi havuz balığı](carassius-gibelio) esas olarak sazan yavrusu bırakmalarıyla yayıldı; balıkçılar da sazanı ve Çin sazanlarını yeni sulara, çoğu zaman yasa dışı olarak bıraktı. Canlı balığı bir sudan diğerine taşımayın ve takımlarınızı geziler arasında temizleyip kurutun.",
        ],
      },
    ],
    summary:
      "Sazan en iyi 20–28 °C'de, geç ilkbahardan erken sonbahara kadar, çoğunlukla şafakta ve alacakaranlıkta beslenir. İyi yemler konserve mısır, solucan, ekmek, boilie ve ıslatılıp haşlanmış kuru mısırdır. İç sularda en fazla 3 yemli iğne kullanın ve oltayı başıboş bırakmayın. Yalnızca 32 cm ve üzeri sazanı alıkoyun. Balığa minderin üstünde ıslak elle dokunun ve canlı balığı başka bir suya taşımayın.",
    title: "Gürcistan'da sazan avı: mevsim, yem, av yerleri ve kurallar",
  },
};

const SOURCES: readonly GuideArticleSource[] = [
  {
    name: "Government of Georgia Resolution №423 (31.12.2013) — Technical Regulation on Fishing and Protection of Fish Stocks, consolidated to Resolution №617 (16.12.2026)",
    supports: {
      en: "No fishing within 500 m of dams (Art. 4.2); carp closures in Paravani and Paliastomi with the amateur and sport fishing exemption (Art. 4.3); hook limits, no unattended gear and protected areas (Art. 13); measuring length (Art. 9); carp minimum size 32 cm (Annex 2).",
      ka: "კაშხლიდან 500 მ-ის ფარგლებში თევზჭერის აკრძალვა (მუხლი 4.2); კობრის აკრძალვის ვადები ფარავანსა და პალიასტომში და სამოყვარულო და სპორტული თევზჭერის გამონაკლისი (მუხლი 4.3); ნემსკავების ლიმიტი, იარაღის უყურადღებოდ დატოვების აკრძალვა და დაცული ტერიტორიები (მუხლი 13); სიგრძის გაზომვა (მუხლი 9); კობრის მინიმალური ზომა 32 სმ (დანართი 2).",
      ru: "Запрет лова ближе 500 м к плотинам (ст. 4.2); запретные сроки для карпа на Паравани и Палиастоми и исключение для любительского и спортивного лова (ст. 4.3); лимит крючков, запрет оставлять снасти без присмотра, охраняемые территории (ст. 13); измерение длины (ст. 9); минимальный размер карпа 32 см (прил. 2).",
      tr: "Barajlara 500 m mesafede avlanma yasağı (md. 4.2); Paravani ve Paliastomi'de sazan yasakları ve amatör ile sportif balıkçılık istisnası (md. 4.3); iğne sınırı, takımı başıboş bırakma yasağı ve korunan alanlar (md. 13); boy ölçümü (md. 9); sazanın asgari boyu 32 cm (Ek 2).",
    },
    url: "https://matsne.gov.ge/ka/document/view/2187155",
  },
  {
    name: "Georgian National Encyclopedia — Common carp (N. Ninua)",
    supports: {
      en: "Georgian names; size up to 1 m and 20 kg; maturity at 3–5 years; spawning 2–3 times from April to September; diet; rivers, lakes and reservoirs where carp occur and the main carp fishing sites in Georgia.",
      ka: "ქართული სახელები; ზომა 1 მ-მდე და წონა 20 კგ-მდე; სქესობრივი სიმწიფე 3–5 წლის ასაკში; ქვირითობა აპრილიდან სექტემბრამდე 2–3-ჯერ; კვება; მდინარეები, ტბები და წყალსაცავები, სადაც კობრი გვხვდება, და კობრის ჭერის მთავარი ადგილები საქართველოში.",
      ru: "Грузинские названия; размер до 1 м и 20 кг; созревание в 3–5 лет; нерест 2–3 раза с апреля по сентябрь; питание; реки, озёра и водохранилища, где встречается карп, и главные места его ловли в Грузии.",
      tr: "Gürcüce adlar; 1 m'ye ve 20 kg'a kadar boy; 3–5 yaşta olgunlaşma; nisandan eylüle 2–3 kez yumurtlama; beslenme; sazanın bulunduğu nehir, göl ve barajlar ile Gürcistan'daki başlıca sazan avı yerleri.",
    },
    url: "https://georgianencyclopedia.ge/ka/pdf-export/27808",
  },
  {
    name: "FishBase — Cyprinus carpio",
    supports: {
      en: "Wild stocks occur naturally only in rivers of the Black Sea, Caspian and Aral basins; most active at dusk and dawn; spawning in shallow, weedy margins when the water warms in May–June.",
      ka: "ველური პოპულაციები ბუნებრივად მხოლოდ შავი, კასპიისა და არალის ზღვების აუზების მდინარეებშია; ყველაზე აქტიურია შებინდებისას და გამთენიისას; ქვირითობს არაღრმა, მცენარეებიან ნაპირებთან, როცა წყალი მაის-ივნისში თბება.",
      ru: "Дикие популяции естественно обитают только в реках бассейнов Чёрного, Каспийского и Аральского морей; наиболее активен в сумерках и на рассвете; нерест на мелких заросших участках, когда вода прогревается в мае–июне.",
      tr: "Yabani stoklar doğal olarak yalnızca Karadeniz, Hazar ve Aral havzası nehirlerinde bulunur; en aktif alacakaranlıkta ve şafakta; su mayıs–haziranda ısınınca sığ, otlu kıyılarda yumurtlar.",
    },
    url: "https://fishbase.se/summary/Cyprinus-carpio.html",
  },
  {
    name: "FishBase — Cyprinus carpio in Georgia (country record)",
    supports: {
      en: "The common carp is listed as native in Georgia.",
      ka: "კობრი საქართველოში ადგილობრივ სახეობადაა აღრიცხული.",
      ru: "Карп указан как аборигенный вид Грузии.",
      tr: "Sazan, Gürcistan'da yerli tür olarak kayıtlıdır.",
    },
    url: "https://fishbase.se/Country/CountrySpeciesSummary.php?c_code=268&id=1450",
  },
  {
    name: "FAO — Mass production of advanced fry and fingerlings in ponds: Common carp, chapter 6",
    supports: {
      en: "Common carp consume very little food below 10 °C and stop feeding at 7 °C.",
      ka: "კობრი 10 °C-ზე დაბლა ძალიან ცოტა საკვებს მოიხმარს, 7 °C-ზე კი კვებას წყვეტს.",
      ru: "Карп почти не потребляет корм ниже 10 °C и прекращает питаться при 7 °C.",
      tr: "Sazan 10 °C'nin altında çok az yem tüketir ve 7 °C'de beslenmeyi bırakır.",
    },
    url: "https://www.fao.org/4/X0086E/X0086E06.htm",
  },
  {
    name: "FAO Cultured Aquatic Species Information Programme — Cyprinus carpio",
    supports: {
      en: "Omnivorous diet with a strong tendency towards animal food; European carp start spawning at 17–18 °C; in temperate climates carp reach 1–2 kg after 2–4 growing seasons.",
      ka: "ყოვლისმჭამელია, ცხოველური საკვებისკენ მკვეთრი მიდრეკილებით; ევროპული კობრი ქვირითობას 17–18 °C-ზე იწყებს; ზომიერ კლიმატში 1–2 კგ-ს 2–4 სავეგეტაციო სეზონში აღწევს.",
      ru: "Всеядный, с выраженной склонностью к животной пище; европейский карп начинает нереститься при 17–18 °C; в умеренном климате достигает 1–2 кг за 2–4 вегетационных сезона.",
      tr: "Hayvansal besine belirgin eğilimli hepçil beslenme; Avrupa sazanı 17–18 °C'de yumurtlamaya başlar; ılıman iklimde 2–4 büyüme mevsiminde 1–2 kg'a ulaşır.",
    },
    url: "https://www.fao.org/fishery/docs/DOCUMENT/aquaculture/CulturedSpecies/file/en/en_commoncarp.htm",
  },
  {
    name: "New Jersey Division of Fish & Wildlife — Common carp",
    supports: {
      en: "Optimum temperature 20–28 °C; carp occupy shallow, weedy areas in summer and early autumn and move to deeper water as the temperature drops.",
      ka: "ოპტიმალური ტემპერატურა 20–28 °C; ზაფხულსა და ადრეულ შემოდგომაზე კობრი არაღრმა, მცენარეებიან ადგილებში ბინადრობს, აცივებისას კი ღრმა წყალში გადადის.",
      ru: "Оптимальная температура 20–28 °C; летом и в начале осени карп держится на мелких заросших участках, а при похолодании уходит на глубину.",
      tr: "En uygun sıcaklık 20–28 °C; sazan yazın ve erken sonbaharda sığ, otlu alanlarda durur, sıcaklık düştükçe derin suya geçer.",
    },
    url: "https://dep.nj.gov/wp-content/uploads/njfw/carp.pdf",
  },
  {
    name: "Connecticut DEEP — Carp fishing in Connecticut",
    supports: {
      en: "In spring carp move from deep water to feed in the warming shallows; dry maize is soaked for about 24 hours and boiled for 30–40 minutes; how the hair rig hooks the fish; do not let carp flap on the ground or lift them by the gills; use an unhooking mat.",
      ka: "გაზაფხულზე კობრი ღრმა წყლიდან გამთბარ არაღრმა ადგილებში გადადის; ხმელ სიმინდს დაახლოებით 24 საათით ალბობენ და 30–40 წუთს ხარშავენ; როგორ წამოეგება თევზი თმის მონტაჟზე; კობრს მიწაზე ფართხალი არ უნდა აცალოთ და ლაყუჩებით არ უნდა აწიოთ; გამოიყენეთ საფენი.",
      ru: "Весной карп выходит с глубины кормиться на прогревающемся мелководье; сухую кукурузу замачивают примерно на 24 часа и варят 30–40 минут; как засекает волосяная оснастка; не давать карпу биться о землю и не поднимать за жабры; использовать карповый мат.",
      tr: "İlkbaharda sazan derin sudan ısınan sığlıklara beslenmeye çıkar; kuru mısır yaklaşık 24 saat ıslatılıp 30–40 dakika haşlanır; saç takımının balığı nasıl iğnelediği; sazanın yerde çırpınmasına izin vermemek ve solungaçtan kaldırmamak; minder kullanmak.",
    },
    url: "https://portal.ct.gov/-/media/DEEP/fishing/rotating_images/carp/Carppdf.pdf?la=en",
  },
  {
    name: "Missouri Department of Conservation — Carpe Diem (Missouri Conservationist, June 2001)",
    supports: {
      en: "Carp feed more actively in the morning and evening, but midday can also be productive; a pre-baited spot draws carp within hours to a day.",
      ka: "კობრი დილით და საღამოს უფრო აქტიურად იკვებება, თუმცა შუადღითაც იჭირება; წინასწარ მოკვებილ ადგილას კობრი რამდენიმე საათიდან ერთ დღემდე პერიოდში მოდის.",
      ru: "Карп активнее кормится утром и вечером, но может клевать и днём; к прикормленному месту карп подходит за несколько часов или сутки.",
      tr: "Sazan sabah ve akşam daha aktif beslenir, ama öğle saatleri de verimli olabilir; önceden yemlenen yere sazan birkaç saat ile bir gün içinde gelir.",
    },
    url: "https://mdc.mo.gov/magazines/conservationist/2001-06/carpe-diem",
  },
  {
    name: "New York State DEC — Carp fishing",
    supports: {
      en: "Baits such as commercial carp baits, canned corn, worms and bread dough; hooks of size 2–6 and 8–12 lb line; a float is usually a bad idea because carp drop a bait at the slightest resistance.",
      ka: "სატყუარები: კობრის მზა სატყუარები, დაკონსერვებული სიმინდი, ჭიები და პურის ცომი; №2–6 ნემსკავი და 8–12 ფუნტის ძაფი; ტივტივა ხშირად ცუდი არჩევანია, რადგან კობრი სატყუარას უმცირეს წინააღმდეგობაზე აგდებს.",
      ru: "Наживки: готовые карповые наживки, консервированная кукуруза, черви и хлебное тесто; крючки №2–6 и леска 8–12 фунтов; поплавок обычно плохой выбор, потому что карп бросает наживку при малейшем сопротивлении.",
      tr: "Yemler: hazır sazan yemleri, konserve mısır, solucan ve ekmek hamuru; 2–6 numara iğne ve 8–12 lb misina; şamandıra genellikle kötü bir seçimdir, çünkü sazan en küçük dirençte yemi bırakır.",
    },
    url: "https://dec.ny.gov/things-to-do/freshwater-fishing/learn-to-fish/tips-skills/carp-fishing",
  },
  {
    name: "Canal & River Trust — Carp",
    supports: {
      en: "Carp can be caught off the surface with bread; pellets and boilies are popular carp baits; the earthworm is a traditional carp bait.",
      ka: "კობრს ზედაპირზე პურით იჭერენ; გრანულები და ბოილები კობრის პოპულარული სატყუარებია; ჭიაყელა კობრის ტრადიციული სატყუარაა.",
      ru: "Карпа можно ловить с поверхности на хлеб; пеллеты и бойлы — популярные карповые наживки; дождевой червь — традиционная наживка на карпа.",
      tr: "Sazan yüzeyden ekmekle tutulabilir; pelet ve boilie popüler sazan yemleridir; toprak solucanı geleneksel bir sazan yemidir.",
    },
    url: "https://canalrivertrust.org.uk/things-to-do/fishing/caring-for-our-fish/freshwater-fish-species/carp",
  },
  {
    name: "Canal & River Trust — Sweetcorn",
    supports: {
      en: "Sweetcorn is one of the top baits for carp, typically a summer bait.",
      ka: "დაკონსერვებული სიმინდი კობრის ერთ-ერთი საუკეთესო სატყუარაა, ძირითადად ზაფხულში.",
      ru: "Консервированная кукуруза — одна из лучших наживок на карпа, обычно летняя.",
      tr: "Konserve mısır, genellikle yaz yemi olarak en iyi sazan yemlerinden biridir.",
    },
    url: "https://canalrivertrust.org.uk/things-to-do/fishing/learn-to-fish/fishing-baits/sweetcorn",
  },
  {
    name: "Canal & River Trust — Hemp and tares",
    supports: {
      en: "Hemp is soaked and then boiled until the shell splits.",
      ka: "კანაფის თესლს ალბობენ და ხარშავენ, სანამ ნაჭუჭი არ გასკდება.",
      ru: "Коноплю замачивают и варят, пока не лопнет оболочка.",
      tr: "Kenevir ıslatılır, sonra kabuğu çatlayana kadar haşlanır.",
    },
    url: "https://canalrivertrust.org.uk/things-to-do/fishing/learn-to-fish/fishing-baits/hemp-and-tares",
  },
  {
    name: "Environment Agency — Responsible angling: a sport worth looking after",
    supports: {
      en: "Too much groundbait rots and uses up oxygen, which can kill fish in summer; handle fish only with wet hands and not with towels; hold the fish in the water until it swims off; clean and dry tackle between waters.",
      ka: "ზედმეტი მისატყუარი საკვები ლპება და ჟანგბადს ხარჯავს, რამაც ზაფხულში შეიძლება თევზი დახოცოს; თევზს მხოლოდ სველი ხელით შეეხეთ და არა პირსახოცით; დაიჭირეთ წყალში, სანამ თავისით არ გაცურავს; ინვენტარი წყალსატევებს შორის გაასუფთავეთ და გააშრეთ.",
      ru: "Избыток прикормки гниёт и расходует кислород, что летом может погубить рыбу; брать рыбу только мокрыми руками, без полотенца; держать в воде, пока не уплывёт; очищать и сушить снасти между водоёмами.",
      tr: "Fazla yem çürür ve oksijeni tüketir, bu yazın balık ölümüne yol açabilir; balığa yalnızca ıslak elle dokunun, havluyla değil; kendi yüzüp gidene kadar suda tutun; takımları sular arasında temizleyip kurutun.",
    },
    url: "https://environmentagency.blog.gov.uk/2016/08/05/responsible-angling-a-sport-worth-looking-after/",
  },
  {
    name: "Environment Agency — Angling and wildlife: Golden Rules (2010)",
    supports: {
      en: "Fixed leads are acceptable only if the lead can slip free when snagged, so that a fish or bird does not drag it after a line break; the hook length should be weaker than the reel line; use barbless hooks.",
      ka: "უძრავი ტყვია დასაშვებია მხოლოდ მაშინ, თუ გაჩხირვისას თავისუფლდება, რომ ძაფის გაწყვეტის შემდეგ თევზს ან ფრინველს არ დარჩეს მიბმული; სადავე ძაფი მთავარ ძაფზე სუსტი უნდა იყოს; გამოიყენეთ უწვერო ნემსკავი.",
      ru: "Глухой груз допустим, только если он освобождается при зацепе, чтобы после обрыва рыба или птица не тащила его; поводок должен быть слабее основной лески; используйте крючки без бородки.",
      tr: "Sabit kurşun ancak takıldığında serbest kalabiliyorsa kabul edilir, böylece misina koptuktan sonra balık ya da kuş onu sürüklemez; köstek ana misinadan zayıf olmalıdır; dikensiz iğne kullanın.",
    },
    url: "https://canalrivertrust.org.uk/media/document/a9qH13iYDlqiOlnAz7fihw/w9zdMxNf_ZhTYKujW0hq9hkIH8PSf9GgAEFv5eeEjEw/aHR0cHM6Ly9jcnRwcm9kY21zdWtzMDEuYmxvYi5jb3JlLndpbmRvd3MubmV0L2RvY3VtZW50Lw/01899cb4-093f-7f10-b3aa-dbf8e5e0db8a.pdf",
  },
  {
    name: "NI Direct — Catch and release fishing guidelines",
    supports: {
      en: "Use barbless hooks, keep handling to a minimum and the fish in the water, wet your hands, cut the line close to a deep hook, support the fish until it recovers; survival drops in water above 21 °C.",
      ka: "გამოიყენეთ უწვერო ნემსკავი, თევზს რაც შეიძლება ნაკლებად შეეხეთ და წყალში დატოვეთ, ხელები დაისველეთ, ღრმად მოხვედრილ ნემსკავთან ძაფი გადაჭერით, თევზი დაიჭირეთ, სანამ არ მოძლიერდება; 21 °C-ზე თბილ წყალში გადარჩენის შანსი მცირდება.",
      ru: "Используйте крючки без бородки, сводите контакт к минимуму и держите рыбу в воде, смачивайте руки, обрезайте леску у глубоко сидящего крючка, поддерживайте рыбу, пока она не придёт в себя; при воде теплее 21 °C выживаемость падает.",
      tr: "Dikensiz iğne kullanın, balığı mümkün olduğunca az ve suyun içinde tutun, ellerinizi ıslatın, derin iğnede misinayı iğneye yakın kesin, balık kendine gelene kadar destekleyin; 21 °C'nin üzerindeki suda hayatta kalma düşer.",
    },
    url: "https://www.nidirect.gov.uk/articles/catch-and-release-fishing-guidelines",
  },
  {
    name: "Canal & River Trust — Our guide to good fishing",
    supports: {
      en: "Use an unhooking mat when targeting large fish; do not leave rods unattended.",
      ka: "დიდ თევზზე თევზაობისას გამოიყენეთ საფენი; ანკესები უყურადღებოდ არ დატოვოთ.",
      ru: "При ловле крупной рыбы используйте карповый мат; не оставляйте удочки без присмотра.",
      tr: "İri balık avlarken minder kullanın; oltaları başıboş bırakmayın.",
    },
    url: "https://canalrivertrust.org.uk/things-to-do/fishing/fishing-features/our-guide-to-good-fishing",
  },
  {
    name: "Japoshvili, Kuljanishvili & Mumladze (2016) — Fish of the Javakheti lakes, J. Life Sci. Biomed. 71(3)",
    supports: {
      en: "Common carp, formerly present in Paravani and Saghamo lakes, was not found in the 2014–2016 surveys.",
      ka: "კობრი, რომელიც ადრე ფარავნისა და საღამოს ტბებში ბინადრობდა, 2014–2016 წლების კვლევებში აღარ დაფიქსირდა.",
      ru: "Карп, ранее обитавший в озёрах Паравани и Сагамо, в обследованиях 2014–2016 годов не обнаружен.",
      tr: "Daha önce Paravani ve Saghamo göllerinde yaşayan sazan, 2014–2016 araştırmalarında bulunamadı.",
    },
    url: "https://doi.org/10.5281/zenodo.8219417",
  },
  {
    name: "Epitashvili et al. (2025) — Fish of the Algeti River basin, Caucasiana 4: 45–58",
    supports: {
      en: "Carp was introduced into the Algeti reservoir for aquaculture about 40 years ago and is now close to disappearing there.",
      ka: "კობრი ალგეთის წყალსაცავში დაახლოებით 40 წლის წინ აკვაკულტურისთვის შეიყვანეს და იქ ახლა თითქმის გაქრა.",
      ru: "Карп был вселён в Алгетское водохранилище для аквакультуры около 40 лет назад и сейчас там почти исчез.",
      tr: "Sazan yaklaşık 40 yıl önce su ürünleri yetiştiriciliği için Algeti barajına bırakıldı ve şimdi orada neredeyse yok oldu.",
    },
    url: "https://doi.org/10.3897/caucasiana.4.e155494",
  },
  {
    name: "Batumi Shota Rustaveli State University — PhD thesis annotation on the fish of Paliastomi Lake (2021)",
    supports: {
      en: "Common carp numbers in Paliastomi have fallen sharply because of overfishing and human interference.",
      ka: "პალიასტომში კობრის რაოდენობა გადაჭარბებული ჭერისა და ადამიანის ჩარევის გამო მკვეთრად შემცირდა.",
      ru: "Численность карпа в Палиастоми резко сократилась из-за перелова и вмешательства человека.",
      tr: "Paliastomi'de sazan sayısı aşırı avlanma ve insan müdahalesi yüzünden keskin biçimde azaldı.",
    },
    url: "https://www.bsu.edu.ge/text_files/en_file_2505_2.pdf",
  },
  {
    name: "FAO — Fishery Country Profile: Georgia (2005)",
    supports: {
      en: "Common carp is a main commercial species in Georgian lakes and reservoirs, many of which are restocked; mirror carp is farmed in ponds.",
      ka: "კობრი საქართველოს ტბებისა და წყალსაცავების მთავარი სარეწაო სახეობაა, ბევრ მათგანს კობრით აშენებენ; სარკისებრ კობრს ტბორებში ზრდიან.",
      ru: "Карп — основной промысловый вид озёр и водохранилищ Грузии, многие из которых зарыбляют; зеркального карпа выращивают в прудах.",
      tr: "Sazan, Gürcistan göl ve barajlarının başlıca ticari türüdür ve bunların çoğuna balık bırakılır; aynalı sazan göletlerde yetiştirilir.",
    },
    url: "https://www.fao.org/fishery/docs/DOCUMENT/fcp/en/FI_CP_GE.pdf",
  },
  {
    name: "IUCN SSC Invasive Species Specialist Group — Global Invasive Species Database: Cyprinus carpio",
    supports: {
      en: "The common carp is among the 100 of the world's worst invasive alien species; its feeding stirs up sediment and uproots aquatic plants.",
      ka: "კობრი მსოფლიოს 100 ყველაზე საშიშ ინვაზიურ უცხო სახეობას შორისაა; კვებისას ლამს ამღვრევს და წყალმცენარეებს ძირიანად გლეჯს.",
      ru: "Карп входит в список 100 самых опасных инвазивных чужеродных видов мира; кормясь, он взмучивает ил и вырывает водные растения.",
      tr: "Sazan, dünyanın en zararlı 100 istilacı yabancı türü arasındadır; beslenirken çamuru bulandırır ve su bitkilerini söker.",
    },
    url: "https://www.iucngisd.org/gisd/species.php?sc=60",
  },
  {
    name: "Mumladze et al. (2022) — Non-native freshwater species in the South Caucasus, NeoBiota 76: 109–133",
    supports: {
      en: "In Georgia the gibel carp spread mainly as a contaminant of stockings of young common carp; carp and Chinese carps have been introduced to other waters by anglers, mostly illegally.",
      ka: "საქართველოში ვერცხლისფერი კარჩხანა ძირითადად კობრის ლიფსიტებთან ერთად გავრცელდა; კობრი და ჩინური კობრები მეთევზეებმა სხვა წყალსატევებში შეიყვანეს, უმეტესად უკანონოდ.",
      ru: "В Грузии серебряный карась распространился в основном как примесь при зарыблении молодью карпа; карпа и дальневосточных карповых рыболовы вселяли в другие водоёмы, чаще незаконно.",
      tr: "Gürcistan'da gümüşi havuz balığı esas olarak sazan yavrusu bırakmalarına karışarak yayıldı; sazan ve Çin sazanları balıkçılar tarafından başka sulara, çoğunlukla yasa dışı olarak bırakıldı.",
    },
    url: "https://doi.org/10.3897/neobiota.76.82776",
  },
];

export const CARP_FISHING = defineGuideArticle({
  copy: COPY,
  hero: {
    alt: {
      en: "An angler sitting by a misty reservoir at sunrise with two carp rods on a rod pod and a landing net on the grass — illustrative image",
      ka: "მეთევზე მზის ამოსვლისას ნისლიან წყალსაცავთან ზის, სადგამზე კობრის ორი ანკესია, ბალახზე ამოსაყვანი ბადე (ილუსტრაცია)",
      ru: "Рыболов на рассвете сидит у туманного водохранилища, на подставке две карповые удочки, на траве подсак — иллюстративное изображение",
      tr: "Gün doğarken sisli bir barajın kıyısında oturan balıkçı, sehpada iki sazan oltası, çimde kepçe — temsili görsel",
    },
    height: 941,
    src: "https://cdn.reptiles.ge/images/guides/carp-fishing-hero.jpg",
    width: 1672,
  },
  heroPosition: "50% 60%",
  id: "carp-fishing",
  images: {
    handling: {
      alt: {
        en: "A kneeling angler holding a common carp horizontally with wet hands low over a padded unhooking mat — illustrative image",
        ka: "დაჩოქილი მეთევზე კობრს სველი ხელებით ჰორიზონტალურად, დაბლა, რბილი საფენის თავზე იჭერს (ილუსტრაცია)",
        ru: "Рыболов на коленях держит карпа горизонтально мокрыми руками низко над мягким матом — иллюстративное изображение",
        tr: "Diz çökmüş bir balıkçı sazanı ıslak elleriyle yatay olarak yumuşak bir minderin hemen üstünde tutuyor — temsili görsel",
      },
      height: 1024,
      src: "https://cdn.reptiles.ge/images/guides/carp-fishing-handling.jpg",
      width: 1536,
    },
    measurement: {
      alt: {
        en: "A common carp on a wet measuring board with a centimetre scale, its snout against the zero end — illustrative image",
        ka: "კობრი სველ, სანტიმეტრიან საზომ დაფაზე, დინგით ნულოვან ბოლოსთან (ილუსტრაცია)",
        ru: "Карп на мокрой мерной доске с сантиметровой шкалой, рылом к нулевой отметке — иллюстративное изображение",
        tr: "Islak, santimetre cetvelli ölçüm tahtasında burnu sıfır ucuna dayalı bir sazan — temsili görsel",
      },
      height: 1024,
      src: "https://cdn.reptiles.ge/images/guides/carp-fishing-measurement.jpg",
      width: 1536,
    },
  },
  messageKey: "carpFishing",
  ogImage: "https://cdn.reptiles.ge/og/images/guides/carp-fishing.jpg",
  parentHub: "fish",
  pathname: "/fish/kobris-tevzaoba",
  relatedGuideIds: ["fishing-rules", "fishing-calendar"],
  search: {
    icon: "guide",
    keywords: [
      "კობრის თევზაობა",
      "კობრზე თევზაობა",
      "კობრის სატყუარა",
      "კობრის დაჭერა",
      "სად დავიჭიროთ კობრი",
      "კობრის სეზონი",
      "kobris tevzaoba",
      "carp fishing Georgia",
      "carp bait",
      "ловля карпа в Грузии",
      "рыбалка на карпа",
      "Gürcistan sazan avı",
    ],
    rank: 5,
    subtitle: {
      en: "Season, bait, places, size limit and handling",
      ka: "სეზონი, სატყუარა, ადგილები, მინიმალური ზომა და მოპყრობა",
      ru: "Сезон, наживка, места, минимальный размер и обращение с рыбой",
      tr: "Mevsim, yem, av yerleri, asgari boy ve balığa davranış",
    },
    title: {
      en: "Carp fishing in Georgia",
      ka: "კობრის თევზაობა საქართველოში",
      ru: "Ловля карпа в Грузии",
      tr: "Gürcistan'da sazan avı",
    },
  },
  sources: SOURCES,
});
