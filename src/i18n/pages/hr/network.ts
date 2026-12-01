// Hrvatski prijevod za stranicu Mrežna inteligencija.
export const network = {
  header: {
    title: 'Mrežna inteligencija',
    subtitle: 'Mrežni podaci iz preglednika i testovi veze uz privolu',
  },
  disclaimer: {
    title: 'Samo edukativne informacije',
    body: 'Ova web-aplikacija ne može čitati IMSI/TMSI sa SIM-a, MCC/MNC, ID bazne stanice, radijska mjerenja basebanda ni Android TelephonyManager podatke. Procjene preglednika i podaci javne IP adrese nisu mobilna radio-telemetrija te ne mogu otkriti IMSI hvatač niti dokazati napad degradacijom mreže.',
  },
  consent: {
    enableTitle: 'Omogućiti mrežnu dijagnostiku?',
    enableBody: 'Uz vašu privolu javna IP adresa šalje se servisu ipapi.co radi približne IP-lokacije i podataka o organizaciji IP adrese. To ne čita SIM ni mobilni radio. Test brzine šalje testni promet vanjskim mjernim servisima.',
    enableButton: 'Omogući dijagnostiku',
    disableButton: 'Onemogući vanjsku dijagnostiku',
    enabledToastTitle: 'Mrežna dijagnostika omogućena',
    enabledToastDescription: 'Dohvaćanje mrežnih informacija...',
    disabledToastTitle: 'Mrežna dijagnostika onemogućena',
    disabledToastDescription: 'Vanjski API pozivi su onemogućeni.',
    requiredToastTitle: 'Omogućite mrežnu dijagnostiku',
    requiredToastDescription: 'Molimo omogućite mrežnu dijagnostiku za pokretanje testa brzine.',
  },
  errors: {
    invalidDataTitle: 'Primljeni su neispravni podaci',
    invalidDataDescription: 'Mrežne informacije mogu biti nepotpune.',
    requestTimeoutTitle: 'Isteklo vrijeme čekanja zahtjeva',
    requestTimeoutDescription: 'Zahtjev za mrežne informacije je istekao.',
    speedTestTimeoutTitle: 'Isteklo vrijeme testa brzine',
    speedTestTimeoutDescription: 'Test brzine je predugo trajao. Pokušajte ponovno.',
  },
  speedTest: {
    completeTitle: 'Test brzine završen',
    completeDescription: 'Preuzimanje: {{speed}} Mb/s',
    estimationDescription: 'Rezultati temeljeni na procjeni mreže preglednika',
  },
  statusCards: {
    networkType: 'Kategorija veze preglednika',
    ispCarrier: 'Organizacija javne IP adrese',
    latency: 'Procjena RTT-a preglednika',
    estBandwidth: 'Procj. propusnost',
    unknown: 'Nepoznato',
    loading: 'Učitavanje...',
    enableToView: 'Omogućite za prikaz',
  },
  tabs: {
    security: 'Sigurnosna analiza',
    speed: 'Test brzine',
    carrier: 'IP i podaci preglednika',
    frequencies: 'Frekvencije',
  },
  security: {
    indicatorsTitle: 'Sigurnosni pokazatelji',
    indicatorsDescription: 'Analiza potencijalnih mrežnih sigurnosnih rizika u stvarnom vremenu',
    refreshButton: 'Osvježi analizu',
    refreshedToastTitle: 'Sigurnosna analiza osvježena',
    statusBadge: {
      safe: 'SIGURNO',
      warning: 'OPREZ',
      danger: 'RIZIK',
      unknown: 'NEPOZNATO',
    },
    indicators: {
      encryption: {
        name: 'Enkripcija veze',
        descriptionSecure: 'Vaša veza je enkriptirana pomoću TLS/SSL',
        descriptionInsecure: 'Veza nije enkriptirana - podaci mogu biti presretnuti',
        details: 'HTTPS enkriptira podatke između vašeg uređaja i poslužitelja',
      },
      networkType: {
        name: 'Generacija mreže',
        description: 'Kategorija kvalitete veze koju prijavljuje preglednik: {{type}}. To nije generacija mobilne radio-mreže.',
        detailsWarning2g: 'Nije dostupno u ovoj verziji preglednika.',
        detailsCaution3g: 'Nije dostupno u ovoj verziji preglednika.',
        detailsSecure: 'Nije dostupno u ovoj verziji preglednika.',
        detailsUnavailable: 'Preglednik ne može provjeriti mobilnu radio-tehnologiju, identifikatore SIM-a, Cell ID, jačinu radio-signala ni stanje basebanda. Potreban je native Android izvor telemetrije.',
      },
      downgradeRisk: {
        name: 'Rizik od napada degradacijom',
        descriptionAlert: 'Nije dostupno u ovoj verziji preglednika',
        descriptionSafe: 'Nije dostupno u ovoj verziji preglednika',
        descriptionUnavailable: 'Trenutni API-ji preglednika ne mogu utvrditi je li došlo do degradacije mobilne radio-veze.',
        details: 'IMSI hvatači često prisiljavaju telefone na spajanje putem 2G radi lakšeg presretanja',
      },
      latency: {
        name: 'Procjena RTT-a preglednika',
        description: 'Vrijeme odziva veze koje prijavljuje preglednik: {{rtt}} ms',
        details: 'Ovo je vremenska procjena veze preglednika i mreže. Visoka latencija sama po sebi nije dokaz presretanja prometa ni napada posrednika (MITM).',
      },
      dataSaver: {
        name: 'Način štednje podataka',
        descriptionActive: 'Štednja podataka je aktivna - dio sadržaja može biti proksiran',
        descriptionInactive: 'Štednja podataka nije aktivna',
        details: 'Proksirane veze mogu prolaziti kroz poslužitelje trećih strana',
      },
      dnsSecurity: {
        name: 'DNS sigurnost',
        description: 'Status DNS sigurnosti se ne može utvrditi iz preglednika',
        details: 'Razmislite o korištenju DNS-over-HTTPS (DoH) za enkriptirane DNS upite',
      },
    },
    watchFor: {
      title: 'Na što obratiti pozornost',
      imsiCatcher: {
        title: 'Znakovi IMSI hvatača',
        items: [
          'Nagla degradacija na 2G u području jakog signala',
          'Neuobičajene promjene ID-a bazne stanice',
          'Brzo pražnjenje baterije',
          'Pogoršanje kvalitete poziva',
        ],
      },
      silentSms: {
        title: 'Pokazatelji tihog SMS-a',
        items: [
          'Neobjašnjiva mrežna aktivnost',
          'Kratki prekidi signala',
          'Neuobičajeni obrasci korištenja podataka',
          'Telefon se budi bez obavijesti',
        ],
      },
      mitm: {
        title: 'Napad posrednika (MITM)',
        items: [
          'Upozorenja o certifikatima na pouzdanim stranicama',
          'Neuobičajeno visoka latencija',
          'Anomalije u DNS razrješavanju',
          'Neočekivana preusmjeravanja',
        ],
      },
      locationTracking: {
        title: 'Praćenje lokacije',
        items: [
          'Česti prijenosi između baznih stanica dok mirujete',
          'GPS zahtjevi od nepoznatih aplikacija',
          'Wi-Fi probni zahtjevi',
          'Aktivnost Bluetooth skeniranja',
        ],
      },
    },
  },
  carrier: {
    title: 'Informacije o operateru i mreži',
    description: 'Samo kontekst javne IP adrese i veze preglednika; ne prikazuje SIM ni stvarno spojenog mobilnog operatera.',
    ipAddress: 'IP adresa',
    ispOrganization: 'ISP/organizacija',
    asn: 'ASN',
    networkType: 'Vrsta mreže',
    country: 'Zemlja',
    region: 'Regija',
    city: 'Grad',
    timezone: 'Vremenska zona',
    connectionDetails: 'Detalji veze',
    effectiveType: 'Efektivna vrsta',
    downlink: 'Downlink',
    rtt: 'RTT',
    dataSaver: 'Štednja podataka',
    enabled: 'Omogućeno',
    disabled: 'Onemogućeno',
    notAvailable: 'N/D',
    mobileOperatorsIn: 'Mobilni operateri u zemlji {{country}}',
    mobileOperatorsDescription: 'Javni imenik operatera u zemlji {{country}} (MCC {{mcc}}); ne identificira SIM ni stvarno spojenog mobilnog operatera.'
    refreshButton: 'Osvježi informacije',
    refreshedToastTitle: 'Podaci o operateru osvježeni',
  },
  frequencies: {
    title: 'Uobičajene mobilne frekvencije',
    description: 'Referentni vodič kroz frekvencijske opsege mobilnih mreža i njihove sigurnosne karakteristike',
    riskBadge: {
      high: 'VISOK RIZIK',
      medium: 'SREDNJI',
      low: 'NIZAK RIZIK',
      unknown: 'NEPOZNATO',
    },
    bands: {
      '2G (GSM)': {
        note: 'Slaba enkripcija, podložno presretanju',
      },
      '3G (UMTS)': {
        note: 'Bolja enkripcija, još uvijek neke ranjivosti',
      },
      '4G (LTE)': {
        note: 'Jaka enkripcija, najsigurnija zastarjela mreža',
      },
      '5G (NR)': {
        note: 'Najnoviji standardi enkripcije, poboljšana sigurnost',
      },
    },
    monitoringRecommendations: {
      title: 'Preporuke za nadzor',
      items: [
        'Koristite RTL-SDR s gr-gsm za pasivno praćenje GSM frekvencija',
        'Usredotočite se na opsege 900 MHz i 1800 MHz za GSM u većini regija',
        'Pratite neobične emitirajuće kanale ili lažne bazne stanice',
        'Usporedite snimljene ID-eve ćelija s bazom podataka OpenCellID',
        'Pratite obrasce IMSI/TMSI koji ukazuju na pokušaje praćenja',
      ],
    },
  },
} as const;
