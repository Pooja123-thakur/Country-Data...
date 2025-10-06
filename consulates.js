// Consulates mapped per Schengen country, with jurisdiction states in USA
const consulates = {
  "France": [
    { office: "Boston", address: "31 St. James Avenue, Suite 900, Boston, MA 02116", phone: "(617) 832-4400", email: "consulat.boston-fslt@diplomatie.gouv.fr", states: ["Massachusetts", "Maine", "New Hampshire", "Rhode Island", "Vermont"] },
    { office: "Washington, D.C.", address: "4101 Reservoir Road NW, Washington, D.C. 20007", phone: "(202) 944-6000", email: "consulat.washington-fslt@diplomatie.gouv.fr", states: ["District of Columbia", "Delaware", "Maryland", "Pennsylvania", "Virginia", "West Virginia"] },
    { office: "Atlanta", address: "1800 Peachtree Street NW, Suite 505, Atlanta, GA 30309", phone: "(404) 495-1660", email: "consulat.atlanta-fslt@diplomatie.gouv.fr", states: ["Alabama", "Georgia", "Mississippi", "North Carolina", "South Carolina", "Tennessee"] },
    { office: "Miami", address: "1395 Brickell Avenue, Suite 1050, Miami, FL 33131", phone: "(305) 403-4150", email: "consulat.miami-fslt@diplomatie.gouv.fr", states: ["Florida", "Puerto Rico", "U.S. Virgin Islands"] },
    { office: "New Orleans", address: "400 Poydras Street, Suite 1750, New Orleans, LA 70130", phone: "(504) 569-2870", email: "consulat.neworleans-fslt@diplomatie.gouv.fr", states: ["Louisiana"] },
    { office: "Houston", address: "1440 Post Oak Blvd, Suite 250, Houston, TX 77056", phone: "(713) 542-2928", email: "consulat.houston-fslt@diplomatie.gouv.fr", states: ["Texas", "Oklahoma", "Arkansas"] },
    { office: "Chicago", address: "205 N. Michigan Avenue, Suite 3700, Chicago, IL 60601", phone: "(312) 327-5200", email: "consulat.chicago-fslt@diplomatie.gouv.fr", states: ["Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Michigan", "Minnesota", "Missouri", "Nebraska", "North Dakota", "Ohio", "South Dakota", "Wisconsin"] },
    { office: "Los Angeles", address: "10390 Santa Monica Blvd, Suite 410, Los Angeles, CA 90025", phone: "(310) 235-3200", email: "consulat.losangeles-fslt@diplomatie.gouv.fr", states: ["Arizona", "Colorado", "New Mexico", "Southern Nevada"] },
    { office: "San Francisco", address: "88 Kearny Street, Suite 600, San Francisco, CA 94108", phone: "(415) 616-4917", email: "consulat.sanfrancisco-fslt@diplomatie.gouv.fr", states: ["Southern California", "Hawaii", "Idaho", "Montana", "Northern California", "Northern Nevada", "Oregon", "Utah", "Washington", "Wyoming", "Alaska", "Guam", "American Samoa"] },
    { office: "New York", address: "934 Fifth Avenue, New York, NY 10021", phone: "(212) 606-3600", email: "consulat.newyork-fslt@diplomatie.gouv.fr", states: ["New York", "New Jersey", "Connecticut", "Bermuda"] }
  ],
  "Italy": [
    { office: "Boston", address: "600 Atlantic Avenue, MA 02210, Boston, MA", phone: "(617) 722-9201", email: "consolato.boston@esteri.it", states: ["Massachusetts", "Maine", "New Hampshire", "Rhode Island", "Vermont"] },
    { office: "Washington, D.C.", address: "3000 Whitehaven Street NW, Washington, D.C. 20008", phone: "(202) 612-4400", email: "ambasciata.washington@esteri.it", states: ["District of Columbia", "Delaware", "Maryland", "Pennsylvania", "Virginia", "West Virginia"] },
    { office: "Atlanta", address: "1800 Peachtree Street NW, Suite 505, Atlanta, GA 30309", phone: "(404) 495-1660", email: "consolato.atlanta@esteri.it", states: ["Alabama", "Georgia", "Mississippi", "North Carolina", "South Carolina", "Tennessee"] },
    { office: "Miami", address: "4000 Ponce de Leon Blvd, Suite 590, Coral Gables, FL 33146", phone: "(305) 374-6322", email: "consolato.miami@esteri.it", states: ["Florida", "Puerto Rico", "U.S. Virgin Islands"] },
    { office: "New Orleans", address: "400 Poydras Street, Suite 1750, New Orleans, LA 70130", phone: "(504) 569-2870", email: "consolato.neworleans@esteri.it", states: ["Louisiana"] },
    { office: "Houston", address: "1300 Post Oak Blvd, Suite 660, Houston, TX 77056", phone: "(713) 850-7520", email: "consolato.houston@esteri.it", states: ["Texas", "Oklahoma", "Arkansas"] },
    { office: "Chicago", address: "500 North Michigan Avenue, Suite 1850, Chicago, IL 60611", phone: "(312) 467-1550", email: "consolato.chicago@esteri.it", states: ["Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Michigan", "Minnesota", "Missouri", "Nebraska", "North Dakota", "Ohio", "South Dakota", "Wisconsin"] },
    { office: "Los Angeles", address: "12400 Wilshire Blvd, Suite 300, Los Angeles, CA 90025", phone: "(310) 820-0622", email: "consolato.losangeles@esteri.it", states: ["Arizona", "Colorado", "New Mexico", "Southern Nevada"] },
    { office: "San Francisco", address: "2590 Webster Street, San Francisco, CA 94115", phone: "(415) 292-9200", email: "consolato.sanfrancisco@esteri.it", states: ["Southern California", "Hawaii", "Idaho", "Montana", "Northern California", "Northern Nevada", "Oregon", "Utah", "Washington", "Wyoming", "Alaska", "Guam", "American Samoa"] },
    { office: "New York", address: "690 Park Avenue, New York, NY 10065", phone: "(212) 737-9100", email: "consolato.newyork@esteri.it", states: ["New York", "New Jersey", "Connecticut", "Bermuda"] }
  ],
  "Germany": [
    { office: "Washington, D.C.", address: "4645 Reservoir Road NW, Washington, D.C. 20007", phone: "+1 (202) 298-4000", email: "washington@minbuza.nl", states: ["District of Columbia", "Delaware", "Maryland", "Virginia", "West Virginia"] },
    { office: "Atlanta", address: "285 Peachtree Center Avenue, N.E., Suite 901, Atlanta, GA 30303-1221", phone: "+1 (404) 905-0000", email: "atlanta@minbuza.nl", states: ["Alabama", "Georgia", "Mississippi", "North Carolina", "South Carolina", "Tennessee"] },
    { office: "Miami", address: "1001 Brickell Bay Drive, Suite 2700, Miami, FL 33131", phone: "+1 (786) 866-0480", email: "miami@minbuza.nl", states: ["Florida", "Puerto Rico", "U.S. Virgin Islands"] },
    { office: "Chicago", address: "875 North Michigan Avenue, Suite 3100, Chicago, IL 60611", phone: "+1 (312) 780-1314", email: "chicago@minbuza.nl", states: ["Illinois", "Iowa", "Kansas", "Kentucky", "Michigan", "Minnesota", "Missouri", "Nebraska", "North Dakota", "Ohio", "South Dakota", "Wisconsin"] },
    { office: "San Francisco", address: "120 Kearny Street, Suite 3100, San Francisco, CA 94104", phone: "+1 (415) 291-2033", email: "sanfrancisco@minbuza.nl", states: ["California", "Hawaii", "Nevada", "Oregon", "Washington"] },
    { office: "New York", address: "885 Second Avenue, 42nd Floor, New York, NY 10017", phone: "+1 (646) 430-1900", email: "newyork@minbuza.nl", states: ["New York", "New Jersey", "Connecticut", "Bermuda"] },
    { office: "Los Angeles", address: "11766 Wilshire Blvd, Suite 1250, Los Angeles, CA 90025", phone: "+1 (310) 477-1009", email: "losangeles@minbuza.nl", states: ["California (Southern)", "Nevada (Southern)", "Arizona", "New Mexico", "Texas"] },
    { office: "Houston", address: "1330 Post Oak Blvd, Suite 1850, Houston, TX 77056", phone: "+1 (713) 627-7770", email: "houston@minbuza.nl", states: ["Texas (Northern)", "Oklahoma", "Arkansas", "Louisiana"] },
    { office: "Boston", address: "3 Copley Place, Suite 500, Boston, MA 02116", phone: "+1 (617) 369-4900", email: "boston@minbuza.nl", states: ["Massachusetts", "Maine", "New Hampshire", "Rhode Island", "Vermont"] }
  ],
  "Croatia": [
    { office: "Washington, D.C.", address: "2343 Massachusetts Avenue NW, Washington, D.C. 20008", phone: "+1 (202) 588-5899", email: "crocons.washington@mvep.hr", states: ["Alabama", "District of Columbia", "Kentucky", "Maryland", "Mississippi", "Ohio", "Pennsylvania", "Tennessee", "Virginia", "West Virginia"] },
    { office: "New York", address: "820 Second Avenue, 18th Floor, New York, NY 10017", phone: "+1 (646) 273-2700", email: "crocons.newyork@mvep.hr", states: ["Connecticut", "Delaware", "Florida", "Georgia", "Maine", "Massachusetts", "New Hampshire", "New Jersey", "New York", "North Carolina", "Rhode Island", "South Carolina", "Vermont", "Puerto Rico", "U.S. Virgin Islands"] },
    { office: "Los Angeles", address: "11766 Wilshire Blvd, Suite 1250, Los Angeles, CA 90025", phone: "+1 (310) 477-1009", email: "crocons.la@mvep.hr", states: ["Alaska", "Arizona", "California", "Colorado", "Hawaii", "Idaho", "Kansas", "Montana", "Nebraska", "Nevada", "New Mexico", "North Dakota", "Oklahoma", "Oregon", "South Dakota", "Texas", "Utah", "Washington", "Wyoming"] },
    { office: "Chicago", address: "737 N. Michigan Avenue, Suite 1030, Chicago, IL 60611", phone: "+1 (312) 482-9902", email: "crocons.chicago@mvep.hr", states: ["Arkansas", "Illinois", "Indiana", "Iowa", "Louisiana", "Michigan", "Minnesota", "Wisconsin"] }
  ],
  "Switzerland": [
    { office: "Washington, D.C.", address: "2900 Cathedral Avenue NW, Washington, D.C. 20008", phone: "+1 (202) 745-7900", email: "washington@eda.admin.ch", states: ["District of Columbia", "Delaware", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Maryland", "Missouri", "Nebraska", "Virginia", "West Virginia"] },
    { office: "Atlanta", address: "1075 Peachtree Street NE, Suite 1550, Atlanta, GA 30309", phone: "+1 (404) 870-2000", email: "atlanta@eda.admin.ch", states: ["Georgia", "North Carolina", "South Carolina", "Alabama", "Florida", "Mississippi", "Tennessee"] },
    { office: "New York", address: "885 Second Avenue, 42nd Floor, New York, NY 10017", phone: "+1 (646) 430-1900", email: "newyork@eda.admin.ch", states: ["New York", "New Jersey", "Connecticut", "Pennsylvania", "Rhode Island", "Vermont"] },
    { office: "San Francisco", address: "120 Kearny Street, Suite 3100, San Francisco, CA 94104", phone: "+1 (415) 291-2033", email: "sanfrancisco@eda.admin.ch", states: ["California", "Hawaii", "Nevada", "Oregon", "Washington", "Alaska", "Montana", "Idaho", "Utah", "Wyoming"] },
    { office: "Chicago", address: "875 North Michigan Avenue, Suite 3100, Chicago, IL 60611", phone: "+1 (312) 780-1314", email: "chicago@eda.admin.ch", states: ["Illinois", "Michigan", "Ohio", "Wisconsin"] },
    { office: "Houston", address: "1330 Post Oak Blvd, Suite 1850, Houston, TX 77056", phone: "+1 (713) 627-7770", email: "houston@eda.admin.ch", states: ["Texas", "Oklahoma", "Louisiana", "Arkansas"] },
    { office: "Los Angeles", address: "11766 Wilshire Blvd, Suite 1250, Los Angeles, CA 90025", phone: "+1 (310) 477-1009", email: "losangeles@eda.admin.ch", states: ["Arizona", "New Mexico", "Nevada", "Utah"] },
    { office: "Miami", address: "13690 NW 14th Street, Miami, FL 33182", phone: "+1 (786) 838-2912", email: "miami@honrep.ch", states: ["Florida", "Puerto Rico", "U.S. Virgin Islands"] },
    { office: "New Orleans", address: "720 Mandeville Street, Suite 208, New Orleans, LA 70117", phone: "+1 (504) 566-0233", email: "neworleans@honrep.ch", states: ["Louisiana", "Mississippi"] },
    { office: "Fort Mill", address: "1012 Market Street, Suite 305, Fort Mill, SC 29708", phone: "+1 (803) 802-4442", email: "carolinas@honrep.ch", states: ["South Carolina", "North Carolina"] },
    { office: "Las Vegas", address: "1861 Casa De Elegante Court, Las Vegas, NV 89117", phone: "+1 (702) 885-7947", email: "lasvegas@honrep.ch", states: ["Nevada", "Arizona"] },
    { office: "Salt Lake City", address: "129 West 3300 North, Lehi, UT 84043", phone: "+1 (801) 550-0739", email: "saltlakecity@honrep.ch", states: ["Utah", "Colorado"] },
    { office: "Phoenix", address: "8800 N 65th Street, Paradise Valley, AZ 85253", phone: "+1 (480) 432-0424", email: "phoenix@honrep.ch", states: ["Arizona", "New Mexico"] },
    { office: "Seattle", address: "6920 94th Ave SE, Mercer Island, WA 98040-5442", phone: "+1 (206) 228-8110", email: "seattle@honrep.ch", states: ["Washington", "Oregon", "Idaho", "Alaska"] },
    { office: "San Juan", address: "55 Calle Taft, Apt 6C, San Juan, PR 00911-1239", phone: "+1 (787) 667-9792", email: "sanjuan@honrep.ch", states: ["Puerto Rico"] },
    { office: "Shaker Heights", address: "2711 Cranlyn Road, Shaker Heights, OH 44122", phone: "+1 (440) 546-1370", email: "cleveland@honrep.ch", states: ["Ohio"] }
  ],
  "Norway": [
    { office: "Washington, D.C.", address: "2720 34th Street NW, Washington, D.C. 20008", phone: "+1 (202) 333-6000", email: "emb.washington@mfa.no", states: ["Alabama", "Arkansas", "Connecticut", "Delaware", "Florida", "Georgia", "Illinois", "Indiana", "Iowa", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Nebraska", "New Hampshire", "New Jersey", "New York", "North Carolina", "Ohio", "Pennsylvania", "Rhode Island", "South Carolina", "Tennessee", "Vermont", "Virginia", "West Virginia", "Wisconsin", "U.S. Virgin Islands", "Bermuda"] },
    { office: "San Francisco", address: "575 Market Street, Suite 3950, San Francisco, CA 94105", phone: "+1 (415) 882-2000", email: "cg.san.francisco@mfa.no", states: ["Alaska", "Arizona", "California", "Colorado", "Hawaii", "Idaho", "Montana", "Nevada", "New Mexico", "Oregon", "Utah", "Washington", "Wyoming"] },
    { office: "New York", address: "885 Second Avenue, 35th Floor, New York, NY 10017", phone: "+1 (646) 430-7500", email: "cg.newyork@mfa.no", states: ["New York", "New Jersey", "Connecticut", "Bermuda"] }
  ],
  "Netherlands": [
    { office: "Washington, D.C.", address: "4200 Linnean Avenue NW, Washington, D.C. 20008", phone: "+1 (202) 244-5300", email: "washington@minbuza.nl", states: ["District of Columbia", "Delaware", "Kentucky", "Maine", "Maryland", "Mississippi", "New Hampshire", "New Jersey", "New York", "Ohio", "Pennsylvania", "Rhode Island", "Vermont", "Virginia", "West Virginia"] },
    { office: "Atlanta", address: "1075 Peachtree Street NE, Suite 1550, Atlanta, GA 30309", phone: "+1 (404) 879-6760", email: "atlanta@minbuza.nl", states: ["Alabama", "Florida", "Georgia", "North Carolina", "South Carolina", "Tennessee"] },
    { office: "Chicago", address: "875 North Michigan Avenue, Suite 3100, Chicago, IL 60611", phone: "+1 (312) 780-1314", email: "chicago@minbuza.nl", states: ["Illinois", "Iowa", "Kansas", "Kentucky", "Michigan", "Minnesota", "Missouri", "Nebraska", "North Dakota", "Ohio", "South Dakota", "Wisconsin"] },
    { office: "Miami", address: "1001 Brickell Bay Drive, Suite 2700, Miami, FL 33131", phone: "+1 (786) 866-0480", email: "miami@minbuza.nl", states: ["Florida", "Puerto Rico", "U.S. Virgin Islands"] },
    { office: "San Francisco", address: "120 Kearny Street, Suite 3100, San Francisco, CA 94104", phone: "+1 (415) 291-2033", email: "sanfrancisco@minbuza.nl", states: ["California", "Hawaii", "Nevada", "Oregon", "Washington"] },
    { office: "New York", address: "885 Second Avenue, 42nd Floor, New York, NY 10017", phone: "+1 (646) 430-1900", email: "newyork@minbuza.nl", states: ["Connecticut", "Maine", "Massachusetts", "New Hampshire", "New Jersey", "New York", "Pennsylvania", "Rhode Island", "Vermont"] }
  ],
  "Sweden": [
    { office: "Washington, D.C.", address: "2900 K Street NW, Washington, D.C. 20007", phone: "+1 (202) 467-2600", email: "DC@gov.se", states: ["District of Columbia", "Delaware", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Maryland", "Missouri", "Nebraska", "Virginia", "West Virginia"] },
    { office: "Anchorage", address: "310 K Street, Suite 200, Anchorage, AK 99501", phone: "+1 (907) 375-5565", email: "anchorage@consulateofsweden.org", states: ["Alaska"] },
    { office: "Atlanta", address: "One Ameris Center, 3490 Piedmont Road, Suite 1400, Atlanta, GA 30305-4808", phone: "+1 (404) 408-7460", email: "atlanta@consulateofsweden.org", states: ["Georgia"] },
    { office: "Boston", address: "295 Devonshire Street, 2nd Floor, Boston, MA 02110", phone: "+1 (617) 451-3456", email: "boston@consulateofsweden.org", states: ["Massachusetts", "Maine", "New Hampshire", "Rhode Island", "Vermont"] },
    { office: "Chicago", address: "5211 North Clark Street, Chicago, IL 60640", phone: "+1 (312) 781-6262", email: "chicago@consulateofsweden.org", states: ["Illinois", "Indiana", "Kentucky", "Michigan", "Tennessee", "Wisconsin"] },
    { office: "Cleveland", address: "The Cleveland Institute of Art, 11610 Euclid Ave, Cleveland, OH 44106", phone: "+1 (216) 421-8016", email: "cleveland@consulateofsweden.org", states: ["Ohio"] },
    { office: "Dallas", address: "6301 Gaston Avenue, Suite 1322, West Tower, Dallas, TX 75214", phone: "+1 (214) 308-2590", email: "dallas@consulateofsweden.org", states: ["North Texas"] },
    { office: "Denver", address: "5675 DTC Blvd, Suite 250, Greenwood Village, CO 80111", phone: "+1 (303) 409-4416", email: "denver@consulateofsweden.org", states: ["Colorado", "New Mexico", "Wyoming"] },
    { office: "Fort Lauderdale", address: "7700 Congress Avenue, Building 2000, Suite 2205, Boca Raton, FL 33487", phone: "+1 (954) 467-3507", email: "fortlauderdale@consulateofsweden.org", states: ["Florida"] },
    { office: "Honolulu", address: "700 Bishop Street, Suite 2100, Honolulu, HI 96813", phone: "+1 (808) 528-4777", email: "honolulu@consulateofsweden.org", states: ["Hawaii"] },
    { office: "Los Angeles", address: "11766 Wilshire Boulevard, Suite 250, Los Angeles, CA 90025", phone: "+1 (424) 372-3444", email: "losangeles@consulateofsweden.org", states: ["Southern California"] },
    { office: "Minneapolis", address: "2600 Park Ave, Minneapolis, MN 55407", phone: "+1 (612) 870-3377", email: "minneapolis@consulateofsweden.org", states: ["Minnesota"] },
    { office: "Houston", address: "3040 Post Oak Boulevard, Houston, TX 77056", phone: "+1 (713) 627-7770", email: "houston@consulateofsweden.org", states: ["Texas"] },
    { office: "New York", address: "One Dag Hammarskjöld Plaza, 885 Second Avenue, New York, NY 10017", phone: "+1 (212) 583-2560", email: "generalkonsulat.new-york@gov.se", states: ["New York", "New Jersey", "Connecticut", "Pennsylvania", "Rhode Island", "Vermont"] },
    { office: "San Francisco", address: "505 Sansome Street, Suite 1010, San Francisco, CA 94111", phone: "+1 (415) 788-2631", email: "sanfrancisco@consulateofsweden.org", states: ["Northern California"] },
    { office: "Seattle", address: "5350 Carillon Point, Kirkland, WA 98033", phone: "+1 (425) 952-6299", email: "seattle@consulateofsweden.org", states: ["Washington", "Oregon", "Idaho", "Alaska"] }
  ],
  "Greece": [
    { office: "Washington, D.C.", address: "2217 Massachusetts Avenue NW, Washington, D.C. 20008", phone: "+1 (202) 939-1300", email: "athens@greekembassy.org", states: ["District of Columbia", "Delaware", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Maryland", "Missouri", "Nebraska", "Virginia", "West Virginia"] },
    { office: "Atlanta", address: "1648 Pierce Drive NE, Atlanta, GA 30329", phone: "+1 (404) 261-3391", email: "consulate@greekconsulateatlanta.org", states: ["Georgia", "North Carolina", "South Carolina", "Alabama", "Mississippi", "Tennessee"] },
    { office: "Boston", address: "186 Atlantic Avenue, Boston, MA 02110", phone: "+1 (617) 523-0100", email: "consulate@greekconsulateboston.org", states: ["Massachusetts", "Maine", "New Hampshire", "Rhode Island", "Vermont"] },
    { office: "Chicago", address: "333 N. Michigan Avenue, Suite 1050, Chicago, IL 60601", phone: "+1 (312) 335-3915", email: "consulate@greekconsulatechicago.org", states: ["Illinois", "Iowa", "Michigan", "Minnesota", "Missouri", "Ohio", "Wisconsin"] },
    { office: "Houston", address: "1100 Louisiana Street, Suite 4900, Houston, TX 77056", phone: "+1 (713) 626-1472", email: "consulate@greekconsulatehouston.org", states: ["Texas"] },
    { office: "Los Angeles", address: "12424 Wilshire Boulevard, Suite 555, Los Angeles, CA 90025", phone: "+1 (310) 824-5200", email: "consulate@greekconsulateLA.org", states: ["California", "Nevada", "Oregon", "Washington"] },
    { office: "New York", address: "69 East 79th Street, New York, NY 10075", phone: "+1 (212) 570-7880", email: "consulate@greekconsulateNY.org", states: ["New York", "New Jersey", "Pennsylvania"] }
  ],
  "Portugal": [
    { office: "Washington, D.C.", address: "2012 Massachusetts Avenue NW, Washington, D.C. 20036", phone: "+1 (202) 332-3007", email: "info.washington@mne.pt", states: ["District of Columbia", "Alabama", "Arkansas", "Florida", "Georgia", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maryland", "Minnesota", "Mississippi", "Missouri", "Nebraska", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "South Carolina", "South Dakota", "Tennessee", "Texas", "Virginia", "West Virginia", "Wisconsin"] },
    { office: "Boston", address: "31 St. James Avenue, Suite 350, Boston, MA 02116", phone: "+1 (617) 536-8740", email: "consulado.boston@mne.pt", states: ["Maine", "Massachusetts (except New Bedford area)", "New Hampshire", "Vermont"] },
    { office: "Newark", address: "The Legal Center at One Riverfront Plaza, Suite 40, Newark, NJ 07102", phone: "+1 (973) 643-4200", email: "newark@mne.pt", states: ["New Jersey", "Pennsylvania"] },
    { office: "New York", address: "757 Third Avenue, Suite 1703, New York, NY 10017", phone: "+1 (646) 273-1231", email: "consulado.newyork@mne.pt", states: ["Connecticut", "Michigan", "New York", "U.S. Virgin Islands", "Puerto Rico", "Bahamas", "Cayman Islands"] },
    { office: "San Francisco", address: "3298 Washington Street, San Francisco, CA 94115", phone: "+1 (415) 346-3400", email: "consulado.sanfrancisco@mne.pt", states: ["California", "Nevada", "Oregon", "Washington"] },
    { office: "New Bedford", address: "628 Pleasant Street, Room 204, New Bedford, MA 02740", phone: "+1 (508) 997-6151", email: "newbedford@mne.pt", states: ["Massachusetts (New Bedford area)"] },
    { office: "Providence", address: "56 Pine Street, Hanley Building, 6th Floor, Providence, RI 02903", phone: "+1 (646) 712-0027", email: "providence@mne.pt", states: ["Rhode Island"] }
  ],
  "Spain": [
    { office: "Washington, D.C.", address: "2375 Pennsylvania Avenue NW, Washington, D.C. 20037", phone: "+1 (202) 452-0100", email: "emb.washington@maec.es", states: ["District of Columbia", "Maryland", "Virginia", "West Virginia", "North Carolina"] },
    { office: "New York", address: "150 East 58th Street, 30th & 31st Floors, New York, NY 10155", phone: "+1 (212) 355-4080", email: "cog.nuevayork@maec.es", states: ["New York", "Connecticut", "Delaware", "Pennsylvania", "New Jersey"] },
    { office: "Boston", address: "31 St. James Avenue, Suite 905, Boston, MA 02116", phone: "+1 (617) 536-2506", email: "cog.boston@maec.es", states: ["Maine", "Massachusetts", "New Hampshire", "Rhode Island", "Vermont"] },
    { office: "Chicago", address: "180 N. Michigan Avenue, Suite 1500, Chicago, IL 60601", phone: "+1 (312) 782-4588", email: "cog.chicago@maec.es", states: ["Illinois", "Indiana", "Iowa", "Kansas", "Nebraska", "North Dakota", "South Dakota", "Ohio", "Kentucky", "Michigan", "Minnesota", "Missouri", "Wisconsin"] },
    { office: "Houston", address: "1800 Bering Drive, Suite 750, Houston, TX 77057", phone: "+1 (713) 783-6200", email: "cog.houston@maec.es", states: ["Alabama", "Arkansas", "Louisiana", "Mississippi", "Tennessee", "New Mexico", "Oklahoma", "Texas"] },
    { office: "Los Angeles", address: "5055 Wilshire Blvd., Suite 860, Los Angeles, CA 90036", phone: "+1 (323) 938-0158", email: "cog.losangeles@maec.es", states: ["California (counties: Imperial, Kern, Los Angeles, Orange, Riverside, San Bernardino, San Diego, San Luis Obispo, Santa Barbara, Ventura)", "Arizona", "Colorado", "Utah"] },
    { office: "Miami", address: "2655 Le Jeune Road, Suite 203, Coral Gables, FL 33134", phone: "+1 (305) 446-5511", email: "cog.miami@maec.es", states: ["Florida", "South Carolina", "Georgia"] },
    { office: "San Francisco", address: "1405 Sutter Street, San Francisco, CA 94109", phone: "+1 (415) 922-2995", email: "cog.sanfrancisco@maec.es", states: ["Alaska", "Northern California", "Hawaii", "Idaho", "Montana", "Nevada", "Oregon", "Washington", "Wyoming", "U.S. Pacific Islands"] },
    { office: "San Juan", address: "Edificio Mercantil Plaza, Piso 11 Oficina 1101, Avenida Ponce de León s/n, Hato Rey - Puerto Rico 00918", phone: "+1 (787) 758-6090", email: "cog.sanjuandepr@maec.es", states: ["Puerto Rico", "Virgin Islands"] }
  ],
  "Austria": [
    { office: "Washington, D.C.", address: "3524 International Court NW, Washington, D.C. 20008", phone: "+1 (202) 895-6700", states: ["District of Columbia", "Alabama", "Arkansas", "Delaware", "Florida", "Georgia", "Kansas", "Louisiana", "Maryland", "Mississippi", "Missouri", "North Carolina", "Oklahoma", "South Carolina", "Tennessee", "Texas", "Virginia", "West Virginia", "U.S. Virgin Islands", "Puerto Rico", "Bahamas"] },
    { office: "Los Angeles", address: "11859 Wilshire Blvd., Suite 501, Los Angeles, CA 90025", phone: "+1 (310) 444-9310", states: ["Alaska", "Arizona", "California", "Colorado", "Hawaii", "Idaho", "Montana", "Nebraska", "Nevada", "New Mexico", "North Dakota", "Oregon", "South Dakota", "Utah", "Washington", "Wyoming", "U.S. Pacific Islands"] },
    { office: "New York", address: "31 East 69th Street, New York, NY 10021", phone: "+1 (212) 737-6400", states: ["Connecticut", "Illinois", "Indiana", "Iowa", "Kentucky", "Maine", "Massachusetts", "Michigan", "Minnesota", "New Hampshire", "New Jersey", "New York", "Ohio", "Pennsylvania", "Rhode Island", "Vermont", "Wisconsin"] }
  ],
  "Poland": [
    { office: "Washington, D.C.", address: "2640 16th Street NW, Washington, D.C. 20009", phone: "+1 (202) 499-1700", states: ["All U.S. states and territories"] },
    { office: "Chicago", address: "1530 N Lake Shore Dr, Chicago, IL 60610", phone: "+1 (312) 337-8166", states: ["Midwest Region"] },
    { office: "Houston", address: "3040 Post Oak Blvd, Suite 525, Houston, TX 77056", phone: "+1 (713) 479-6770", states: ["Southern Region"] },
    { office: "Los Angeles", address: "12400 Wilshire Blvd, Suite 555, Los Angeles, CA 90025", phone: "+1 (310) 442-8500", states: ["Western Region"] },
    { office: "New York", address: "233 Madison Ave, New York, NY 10016", phone: "+1 (646) 237-2100", states: ["Northeast Region"] }
  ],
  "Luxembourg": [
    { office: "Washington, D.C.", address: "2200 Massachusetts Ave NW, Washington, D.C. 20008", phone: "+1 (202) 939-1200", email: "washington.amb@mae.etat.lu", states: ["All USA"] },
    { office: "New York", address: "11 East 68th Street, New York, NY 10065", phone: "+1 (212) 758-4340", email: "newyork@mae.etat.lu", states: ["New York", "Connecticut", "New Jersey", "Pennsylvania"] },
    { office: "Los Angeles", address: "450 North Roxbury Drive, Beverly Hills, CA 90210", phone: "+1 (310) 273-0091", email: "la@honoraryconsulate.lu", states: ["California"] },
    { office: "Miami", address: "999 Brickell Avenue, Miami, FL 33131", phone: "+1 (305) 373-4200", email: "miami@honoraryconsulate.lu", states: ["Florida"] }
  ],
  "Belgium": [
    { office: "Washington, D.C.", address: "1430 K Street NW, Suite 101, Washington, D.C. 20005", phone: "+1 (202) 333-6900", email: "washington@diplobel.us", states: ["All U.S. states and territories"] },
    { office: "New York", address: "One Dag Hammarskjöld Plaza, 885 Second Ave, 41st Floor, New York, NY 10017", phone: "+1 (212) 586-5110", email: "newyork@diplobel.us", states: ["New York", "New Jersey", "Connecticut", "Pennsylvania", "Delaware", "Rhode Island", "Vermont"] },
    { office: "Los Angeles", address: "6300 Wilshire Blvd, Suite 720, Los Angeles, CA 90048", phone: "+1 (323) 857-1244", email: "losangeles@diplobel.us", states: ["California", "Hawaii", "Nevada", "Oregon", "Washington"] },
    { office: "Atlanta", address: "230 Peachtree Street NW, Suite 2250, Atlanta, GA 30303", phone: "+1 (404) 659-2150", email: "atlanta@diplobel.us", states: ["Georgia", "Alabama", "Florida", "North Carolina", "South Carolina", "Tennessee"] }
  ],
  "Lithuania": [
    { office: "Washington, D.C.", address: "2622 16th Street NW, Washington, D.C. 20009", phone: "+1 (202) 234-5860", email: "amb.us@urm.lt", states: ["All U.S. states and territories"] },
    { office: "New York", address: "11 East 52nd Street, New York, NY 10022", phone: "+1 (212) 354-7840", email: "newyork@urm.lt", states: ["New York", "New Jersey", "Connecticut", "Pennsylvania", "Delaware", "Rhode Island", "Vermont"] },
    { office: "Chicago", address: "205 N Michigan Ave, Suite 3700, Chicago, IL 60601", phone: "+1 (312) 397-0382", email: "chicago@urm.lt", states: ["Illinois", "Indiana", "Iowa", "Michigan", "Minnesota", "Missouri", "Nebraska", "North Dakota", "Ohio", "South Dakota", "Wisconsin"] },
    { office: "Los Angeles", address: "11766 Wilshire Blvd, Suite 1250, Los Angeles, CA 90025", phone: "+1 (310) 473-9344", email: "losangeles@urm.lt", states: ["California", "Hawaii", "Nevada", "Oregon", "Washington"] },
    { office: "Houston", address: "1177 West Loop North, Suite 150, Houston, TX 77055", phone: "+1 (713) 622-9018", email: "houston@urm.lt", states: ["Texas"] }
  ],
  "Denmark": [
    { office: "Washington, D.C.", address: "3200 Whitehaven St. NW, Washington, D.C. 20008", states: ["All U.S. states and territories"] },
    { office: "New York", address: "666 Third Avenue, 11th Floor, New York, NY 10017", states: ["Northeast Region"] },
    { office: "Chicago", address: "875 N. Michigan Avenue, Suite 3950, Chicago, IL 60611", states: ["Midwest Region"] },
    { office: "Houston", address: "Williams Tower, 2800 Post Oak Boulevard, Suite 1910, Houston, TX 77056", states: ["Southern Region"] },
    { office: "Palo Alto", address: "299 California Avenue, Suite 200, Palo Alto, CA 94306", states: ["Western Region"] }
  ],
  "Hungary": [
    { office: "Washington, D.C.", address: "3910 Shoemaker Street NW, Washington, D.C. 20008", phone: "+1 (202) 362-6730", email: "info.was@mfa.gov.hu", states: ["All U.S. states and territories"] },
    { office: "New York", address: "223 East 52nd Street, New York, NY 10022", phone: "+1 (212) 752-0669", email: "hucons.nyf@mfa.gov.hu", states: ["Connecticut", "Delaware", "Florida", "Maine", "Massachusetts", "New Hampshire", "New Jersey", "New York", "Puerto Rico", "Rhode Island", "Vermont", "Virgin Islands"] },
    { office: "Chicago", address: "303 East Wacker Drive, Suite 2050, Chicago, IL 60601", phone: "+1 (312) 344-1290", email: "hucons.chi@mfa.gov.hu", states: ["Arkansas", "Illinois", "Indiana", "Iowa", "Kentucky", "Michigan", "Minnesota", "Missouri", "Ohio", "Tennessee", "Wisconsin"] },
    { office: "Los Angeles", address: "11766 Wilshire Blvd, Suite 1250, Los Angeles, CA 90025", phone: "+1 (310) 473-9344", email: "hucons.la@mfa.gov.hu", states: ["Arizona", "California", "Colorado", "Hawaii", "Idaho", "Montana", "Nevada", "New Mexico", "Oregon", "Utah", "Washington", "Wyoming"] },
    { office: "Miami", address: "1001 Brickell Bay Drive, Suite 2700, Miami, FL 33131", phone: "+1 (305) 373-4200", email: "hucons.mia@mfa.gov.hu", states: ["Florida"] },
    { office: "San Francisco", address: "345 California Street, Suite 1500, San Francisco, CA 94104", phone: "+1 (415) 986-8960", email: "hucons.sf@mfa.gov.hu", states: ["California"] },
    { office: "Houston", address: "1177 West Loop North, Suite 150, Houston, TX 77055", phone: "+1 (713) 622-9018", email: "hucons.hou@mfa.gov.hu", states: ["Texas"] }
  ],
  "Liechtenstein": [
    { office: "Washington, D.C.", address: "2900 K Street NW, Suite 602B, Washington, D.C. 20007", phone: "+1 (202) 331-0590", email: "embassy@liechtensteinusa.org", states: ["All USA"] },
    { office: "New York", address: "633 Third Avenue, 27th Floor, New York, NY 10017", phone: "+1 (212) 599-0220", states: ["All USA"] },
    { office: "Los Angeles", address: "400 South Rossmore Avenue, Los Angeles, CA 90020", phone: "+1 (323) 317-9885", email: "liechconsul@aol.com", states: ["California"] },
    { office: "Portland", address: "Portland, OR", states: ["Oregon"] }
  ]
};

// Official visa application portals for each country
const visaPortals = {
  "France": "https://france-visas.gouv.fr/en_US/web/france-visas/",
  "Germany": "https://visa.germany.info/",
  "Italy": "https://vistoperitalia.esteri.it/home/en",
  "Spain": "http://www.exteriores.gob.es/Portal/en/ServiciosAlCiudadano/InformacionParaExtranjeros/Paginas/Visados.aspx",
  "Switzerland": "https://www.eda.admin.ch/countries/usa/en/home/visa/entry-ch/up-90-days.html",
  "Netherlands": "https://www.netherlandsworldwide.nl/visa/the-netherlands/short-stay-schengen-visa",
  "Belgium": "https://diplomatie.belgium.be/en/services/consular_services/visa",
  "Austria": "https://www.bmeia.gv.at/en/",
  "Greece": "https://www.mfa.gr/usa/en/visas/",
  "Portugal": "https://vistos.mne.gov.pt/en/",
  "Sweden": "https://www.swedenabroad.se/en/",
  "Norway": "https://www.udi.no/en/",
  "Denmark": "https://um.dk/en/",
  "Poland": "https://www.gov.pl/web/usa-en/visas",
  "Hungary": "https://konzuliszolgalat.kormany.hu/",
  "Croatia": "https://mvep.gov.hr/en/consular-information/visas/1932",
  "Lithuania": "https://urm.lt/default/en/",
  "Luxembourg": "https://guichet.public.lu/en.html",
  "Liechtenstein": "https://www.llv.li/en/"
};