"use strict";

(function () {
  var pageIndex = [
    {
      url: "./index.html",
      terms: [
        "home",
        "announcements",
        "admissions",
        "jrf",
        "exam",
        "research areas",
        "undergraduate",
        "postgraduate",
        "doctoral",
        "laboratories",
        "facilities"
      ]
    },
    {
      url: "./about.html",
      terms: [
        "about",
        "history",
        "administration",
        "head of department",
        "contact",
        "department of physics"
      ]
    },
    {
      url: "./administration.html",
      terms: ["administration", "head of department", "administrative officer", "office superintendent", "committee", "faculty in-charge"]
    },
    {
      url: "./research.html",
      terms: ["research", "research areas", "condensed matter physics", "high energy physics", "astrophysics", "cosmology", "complex systems", "active matter"]
    },
    {
      url: "./condensed-matter-physics.html",
      terms: ["condensed matter", "quantum materials", "nanostructures", "soft matter physics", "electronic transport", "spintronics", "superconductivity"]
    },
    {
      url: "./faculty.html",
      terms: ["faculty", "staff", "people", "professor", "directory"]
    },
    {
      url: "./graduate-students.html",
      terms: ["graduate students", "students", "phd scholars", "research scholars", "mtech students", "ms research", "integrated msc"]
    },
    {
      url: "./directory.html",
      terms: ["directory", "contacts", "phone", "email", "office", "faculty search"]
    },
    {
      url: "./contact.html",
      terms: ["contact us", "contact", "administrative contacts", "department address", "location", "send enquiry"]
    },
    {
      url: "./news-events.html",
      terms: ["news", "events", "news and events", "seminars", "workshops", "conferences", "announcements", "upcoming events", "past events"]
    },
    {
      url: "./career.html",
      terms: ["career", "careers", "opportunities", "jobs", "openings", "jrf", "postdoctoral fellow", "technical staff", "application process"]
    },
    {
      url: "./ujal-halder.html",
      terms: ["ujal halder", "profile", "publications", "research interests", "biography"]
    }
  ];

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function findResult(query) {
    var q = normalize(query);
    if (!q) {
      return null;
    }

    for (var i = 0; i < pageIndex.length; i += 1) {
      var terms = pageIndex[i].terms;
      for (var j = 0; j < terms.length; j += 1) {
        var term = normalize(terms[j]);
        if (term.indexOf(q) !== -1 || q.indexOf(term) !== -1) {
          return pageIndex[i].url;
        }
      }
    }

    return null;
  }

  function onSubmit(event) {
    event.preventDefault();

    var form = event.currentTarget;
    var input = form.querySelector(".search-input");
    var query = input ? input.value : "";
    var destination = findResult(query);

    if (!destination) {
      if (input) {
        input.setCustomValidity("No matching page found. Try: home, about, faculty, directory, news, or ujal halder.");
        input.reportValidity();
        window.setTimeout(function () {
          input.setCustomValidity("");
        }, 1200);
      }
      return;
    }

    window.location.href = destination;
  }

  var searchForms = document.querySelectorAll("form.search-box");
  for (var i = 0; i < searchForms.length; i += 1) {
    searchForms[i].addEventListener("submit", onSubmit);
  }
})();
