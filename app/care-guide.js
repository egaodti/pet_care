"use client";

import { useEffect, useState } from "react";

const topics = [
  { title: "Food & water", icon: "🥣" },
  { title: "Movement & play", icon: "🎾" },
  { title: "Grooming & comfort", icon: "🫧" },
];

const pets = {
  dog: {
    label: "Dogs",
    tips: [
      "Serve meals on a regular schedule and refill your dog’s water bowl with fresh water.",
      "Make time for a walk or a favorite game. Let your dog stop and sniff along the way.",
      "Brush your dog as their coat needs it and give them a quiet place to rest after play.",
    ],
    tasks: ["Serve meals", "Refresh the water bowl", "Go for a walk or play together", "Tidy the resting area"],
  },
  cat: {
    label: "Cats",
    tips: [
      "Serve meals on a regular schedule and keep fresh water in a quiet, easy-to-reach spot.",
      "Try a short play session with a wand toy or let your cat chase and pounce on a favorite toy.",
      "Keep the litter box tidy and offer a scratching surface and a quiet spot to nap.",
    ],
    tasks: ["Serve meals", "Refresh the water bowl", "Play together", "Scoop the litter box"],
  },
};

const species = Object.keys(pets);

function localDay() {
  const date = new Date();
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function storageKey(pet) {
  return `good-company-checklist-${pet}`;
}

const emptyChecklist = { checked: [], arrivalTime: "" };

function readChecklist(pet, day) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(pet)));
    if (saved?.day === day && Array.isArray(saved.checked)) {
      return {
        checked: saved.checked,
        arrivalTime: typeof saved.arrivalTime === "string" ? saved.arrivalTime : "",
      };
    }
  } catch {
    // A blocked storage API or malformed entry starts with an empty checklist.
  }
  return emptyChecklist;
}

function readChecklists(day) {
  return {
    day,
    dog: readChecklist("dog", day),
    cat: readChecklist("cat", day),
  };
}

export default function CareGuide() {
  const [pet, setPet] = useState("dog");
  const [checklists, setChecklists] = useState({ day: null, dog: emptyChecklist, cat: emptyChecklist });

  useEffect(() => {
    function refreshDay() {
      const day = localDay();
      setChecklists(current => current.day === day ? current : readChecklists(day));
    }

    refreshDay();
    window.addEventListener("focus", refreshDay);
    return () => window.removeEventListener("focus", refreshDay);
  }, []);

  const { tips, tasks } = pets[pet];
  const { checked, arrivalTime } = checklists[pet];
  const done = tasks.filter((_, index) => checked[index] === true).length;

  function updateChecklist(update) {
    const day = localDay();
    const current = checklists.day === day ? checklists : readChecklists(day);
    const next = { ...current[pet], ...update(current[pet]) };
    setChecklists({ ...current, [pet]: next });
    try {
      localStorage.setItem(storageKey(pet), JSON.stringify({ day, ...next }));
    } catch {
      // Changes remain available during this visit when storage is blocked.
    }
  }

  function updateTask(index, isChecked) {
    updateChecklist(current => ({
      checked: tasks.map((_, position) => (
        position === index ? isChecked : current.checked[position] === true
      )),
    }));
  }

  return (
    <>
      <section className="guide" id="care" aria-labelledby="care-title">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="kicker">For dogs and cats</p>
              <h2 id="care-title">The everyday essentials</h2>
            </div>
            <div className="pet-switch" role="group" aria-label="Choose your pet">
              {species.map(name => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === pet}
                  aria-controls="care-cards checklist"
                  onClick={() => setPet(name)}
                >
                  {pets[name].label}
                </button>
              ))}
            </div>
          </div>
          <div className="cards" id="care-cards" aria-live="polite">
            {topics.map(({ title, icon }, index) => (
              <article className="card" key={title}>
                <span className="icon" aria-hidden="true">{icon}</span>
                <h3>{title}</h3>
                <p>{tips[index]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap checklist" id="checklist" aria-labelledby="checklist-title">
        <div className="checklist-panel">
          <div>
            <p className="kicker" id="checklist-pet">For your {pet}</p>
            <h2 id="checklist-title">Today’s care checklist</h2>
            <p>Check off the little things as you go.</p>
            <div className="arrival-field">
              <label htmlFor="arrival-time">Expected store arrival</label>
              <input
                id="arrival-time"
                type="time"
                value={arrivalTime}
                onChange={event => updateChecklist(() => ({ arrivalTime: event.target.value }))}
              />
            </div>
          </div>
          <div className="tasks">
            {tasks.map((task, index) => (
              <label key={task}>
                <input
                  type="checkbox"
                  checked={checked[index] === true}
                  onChange={event => updateTask(index, event.target.checked)}
                />
                <span>{task}</span>
              </label>
            ))}
            <p className="progress" role="status">{done} of {tasks.length} done</p>
          </div>
        </div>
      </section>
    </>
  );
}
