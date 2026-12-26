(() => {
  const events = [
    {
      id: "retailers-summit",
      category: "partner",
      categoryLabel: "Partner Summit",
      groupLabel: "Partner Summits",
      title: "DBPL Annual Retailers & Distributors Summit 2026",
      month: "Nov",
      day: "18",
      year: "2026",
      date: "November 18, 2026",
      time: "10:30 AM – 04:00 PM",
      location: "ITC Sonar, Kolkata",
      image: "assets/images/product/p2.jpg",
      imageAlt: "Thums Up beverage featured for the DBPL partner summit",
      description:
        "Connecting with our network of over 50,000 retail and distribution partners to celebrate shared growth, unveil new seasonal offerings, and strengthen logistics excellence across Bengal.",
      highlights: [
        "Celebrate shared growth with DBPL's retail and distribution partners.",
        "Explore seasonal offerings and business updates.",
        "Strengthen logistics excellence across Bengal.",
      ],
    },
    {
      id: "environment-day",
      category: "sustainability",
      categoryLabel: "Sustainability",
      groupLabel: "Sustainability & CSR",
      title: "World Environment Day: Green Kolkata & Circularity Drive",
      month: "Jun",
      day: "05",
      year: "2026",
      date: "June 5, 2026",
      time: "08:00 AM – 01:00 PM",
      location: "Taratala Plant & Maidan, Kolkata",
      image: "assets/images/product/p1.jpg",
      imageAlt: "Coca-Cola bottle featured for the World Environment Day event",
      description:
        "A community-led sustainability initiative featuring a 5,000-sapling tree plantation drive, plastic circularity workshops, and water replenishment demonstrations across Kolkata.",
      highlights: [
        "Join the community tree-planting drive across Kolkata.",
        "Take part in plastic circularity workshops.",
        "Learn about water replenishment initiatives.",
      ],
    },
    {
      id: "festive-carnival",
      category: "community",
      categoryLabel: "Celebration",
      groupLabel: "Community & Culture",
      title: "Coca-Cola Kolkata Festive Carnival & Refreshment Arena",
      month: "Oct",
      day: "12",
      year: "2026",
      date: "October 12, 2026",
      time: "02:00 PM – 09:00 PM",
      location: "Eco Park, New Town, Kolkata",
      image: "assets/images/product/p4.jpg",
      imageAlt: "Coca-Cola product image for the Kolkata festive carnival",
      description:
        "Celebrating the festive spirit of Bengal with acoustic live music, interactive gaming stalls, exclusive merchandise giveaways, and refreshing beverage tasting zones.",
      highlights: [
        "Enjoy acoustic live music and interactive gaming stalls.",
        "Explore exclusive merchandise giveaways.",
        "Visit the beverage tasting zones.",
      ],
    },
    {
      id: "youth-football",
      category: "community",
      categoryLabel: "Youth & Sports",
      groupLabel: "Community & Culture",
      title: "Bengal Youth Grassroots Football & Active Hydration Camp",
      month: "Dec",
      day: "15",
      year: "2026",
      date: "December 15, 2026",
      time: "09:00 AM – 05:00 PM",
      location: "Salt Lake Stadium Complex, Kolkata",
      image: "assets/images/about_img.jpg",
      imageAlt: "Beverage products featured for the youth football and hydration camp",
      description:
        "Empowering youth athletics through professional coaching clinics, hydration science sessions, and sports gear distributions for over 1,200 aspiring players across West Bengal.",
      highlights: [
        "Join professional grassroots football coaching clinics.",
        "Learn about hydration for active lifestyles.",
        "Support aspiring players across West Bengal.",
      ],
    },
    {
      id: "quality-conclave",
      category: "partner",
      categoryLabel: "Conclave",
      groupLabel: "Partner Summits",
      title: "DBPL Supply Chain & Quality Excellence Conclave",
      month: "Jan",
      day: "28",
      year: "2027",
      date: "January 28, 2027",
      time: "06:00 PM – 10:00 PM",
      location: "DBPL Corporate Auditorium, Kolkata",
      image: "assets/images/company_img.jpg",
      imageAlt: "Diamond Beverages team members at their workplace",
      description:
        "Honouring our exceptional plant engineers, safety stewards, and logistics partners celebrating 500+ consecutive days of accident-free operational excellence.",
      highlights: [
        "Recognize plant engineers, safety stewards, and logistics partners.",
        "Celebrate operational and safety achievements.",
        "Share supply-chain and quality excellence practices.",
      ],
    },
  ];

  const title = document.querySelector("#event-detail-title");
  const image = document.querySelector("#event-detail-image");
  const category = document.querySelector("#event-detail-category");
  const date = document.querySelector("#event-detail-date");
  const time = document.querySelector("#event-detail-time");
  const location = document.querySelector("#event-detail-location");
  const description = document.querySelector("#event-detail-description");
  const highlights = document.querySelector("#event-detail-highlights");
  const relatedList = document.querySelector("#related-event-list");

  if (
    !title ||
    !image ||
    !category ||
    !date ||
    !time ||
    !location ||
    !description ||
    !highlights ||
    !relatedList
  ) {
    return;
  }

  const requestedId = new URLSearchParams(window.location.search).get("event");
  const event = requestedId
    ? events.find((item) => item.id === requestedId)
    : events[0];

  const renderRelatedEvents = (currentEvent) => {
    const categories = [...new Set(events.map((item) => item.groupLabel))];
    relatedList.replaceChildren();

    categories.forEach((groupLabel) => {
      const relatedEvents = events.filter(
        (item) => item.groupLabel === groupLabel && item.id !== currentEvent?.id,
      );
      if (!relatedEvents.length) {
        return;
      }

      const section = document.createElement("section");
      const heading = document.createElement("h3");
      heading.className = "border-b border-gray-100 pb-2 text-xs font-bold uppercase tracking-[0.16em] text-gray-500";
      heading.textContent = groupLabel;

      const list = document.createElement("ul");
      list.className = "mt-3 space-y-3";

      relatedEvents.forEach((relatedEvent) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.className =
          "group block rounded-xl border border-gray-100 p-3 transition hover:border-primary/30 hover:bg-red-50/50";
        link.href = `event-details.html?event=${encodeURIComponent(relatedEvent.id)}`;

        const eventDate = document.createElement("span");
        eventDate.className = "text-xs font-medium text-primary";
        eventDate.textContent = `${relatedEvent.month} ${relatedEvent.day}, ${relatedEvent.year}`;

        const eventTitle = document.createElement("span");
        eventTitle.className =
          "mt-1 block font-heading text-lg font-semibold uppercase leading-tight text-slate-800 transition group-hover:text-primary";
        eventTitle.textContent = relatedEvent.title;

        link.append(eventDate, eventTitle);
        item.append(link);
        list.append(item);
      });

      section.append(heading, list);
      relatedList.append(section);
    });
  };

  if (!event) {
    console.error(`Event details not found for "${requestedId}".`);
    title.textContent = "Event not found";
    image.hidden = true;
    category.hidden = true;
    date.parentElement.hidden = true;
    time.parentElement.hidden = true;
    location.parentElement.hidden = true;
    description.textContent = "This event could not be found. Browse the event list to explore other happenings.";
    highlights.parentElement.hidden = true;
    renderRelatedEvents(null);
    document.title = "Event Not Found | Diamond Beverages (P) Limited (DBPL)";
    return;
  }

  title.textContent = event.title;
  image.src = event.image;
  image.alt = event.imageAlt;
  image.hidden = false;
  category.textContent = event.categoryLabel;
  date.textContent = event.date;
  time.textContent = event.time;
  location.textContent = event.location;
  description.textContent = event.description;
  document.title = `${event.title} | Diamond Beverages (P) Limited (DBPL)`;

  highlights.replaceChildren(
    ...event.highlights.map((highlight) => {
      const item = document.createElement("li");
      item.className = "flex items-start gap-3";

      const icon = document.createElement("i");
      icon.className = "bx bx-check-circle mt-0.5 text-lg text-primary";
      icon.setAttribute("aria-hidden", "true");

      const text = document.createElement("span");
      text.textContent = highlight;

      item.append(icon, text);
      return item;
    }),
  );

  renderRelatedEvents(event);
})();
