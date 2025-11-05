// =======================
// PROFILS DES ÉTUDIANTS
// =======================
const profiles = {
  MouniaBessam: {
    
    name: "Mounia Bessam",
    age: 25,
    dob: "04 mai 2000",
    birthPlace: "Béjaia, Algérie",
    nationality: "Algérienne",
    flag: "🇩🇿",
    codingStrengths: [
     
      "HTML, CSS, JavaScript",
      "Teamwork and creativity",
      "Python",
      "Artificial Intelligence / Machine Learning",
      "SQL and database management",
      "Data analysis and visualization (Pandas, Matplotlib, Seaborn)"
        
    ],
    codingWeaknesses: [
      "Parfois impatiente face aux bugs 😅",
      "Tendance à trop vouloir tout perfectionner"
    ],
    biggestAchievement: "Created an application that allows users to narrate their dream by voice, convert it into text, and generate an image describing that dream.",
    futurePlans: "Become a Data Analyst, specializing in data exploration and visualization.",
    funFact: "I love coding while listening to music 🎧"
  },
  Manel: { name: "Manel", email:"manel@example.com", bio:"Étudiante en M2 Info, motivée et passionnée par la data science." },
  clementine: { name: "Clémentine", email:"clementine@example.com", bio:"Toujours prête à apprendre de nouvelles technologies et à relever des défis." },
  abdou: { name: "Abdou", email:"abdou@example.com", bio:"Passionné par le développement backend et la cybersécurité." },
  Achile: { name: "Achile", email:"achile@example.com", bio:"Fan de code propre et d’optimisation du rendu côté client." },
  Ahmed: { name: "Ahmed", email:"ahmed@example.com", bio:"Étudiant en informatique avec une passion pour l’automatisation et les algorithmes." },
  Ambroise: { name: "Ambroise", email:"ambroise@example.com", bio:"Toujours à la recherche de nouvelles façons d'améliorer l’expérience utilisateur." },
  Anthony: { name: "Anthony", email:"anthony@example.com", bio:"Développeur curieux et motivé, aimant les projets collaboratifs." },
  AnthonyM: { name: "Anthony M.", email:"anthony.m@example.com", bio:"Spécialisé dans le design UX/UI et les animations web." },
  Badre: { name: "Badre", email:"badre@example.com", bio:"Intéressé par le machine learning et les projets open source." },
  Dorian: { name: "Dorian", email:"dorian@example.com", bio:"Aime les challenges techniques et la programmation en équipe." },
  kawther: { name: "Kawther", email:"kawther@example.com", bio:"Passionnée par le développement front-end et l’art numérique." },
  Mattieu: { name: "Mattieu", email:"mattieu@example.com", bio:"Spécialisé dans le développement mobile et les interfaces intuitives." },
  Mehdi: { name: "Mehdi", email:"mehdi@example.com", bio:"Adore explorer les nouvelles technologies et frameworks web." },
  Nicolas: { name: "Nicolas", email:"nicolas@example.com", bio:"Développeur motivé et passionné de JavaScript." },
  yassmine: { name: "Yassmine", email:"yassmine@example.com", bio:"Future ingénieure en informatique, spécialisée en IA." },
  youssef: { name: "Youssef", email:"youssef@example.com", bio:"Apprécie le développement backend et la conception de bases de données." },
  Hafsa: { name: "Hafsa", email:"hafsa@example.com", bio:"Aime créer des interfaces propres et efficaces." }
};

// =======================
// AFFICHAGE DU PROFIL
// =======================
function showProfile(studentId) {
  const modal = document.getElementById("profile-modal");
  const details = document.getElementById("profile-details");
  const modalImg = document.getElementById("modal-img");
  const student = profiles[studentId];

  if (!student) {
    details.innerHTML = "<p>Profil non trouvé.</p>";
    modal.style.display = "flex";
    return;
  }



  if (studentId === "MouniaBessam") {
    details.innerHTML = `
      <h2>${student.name} <span>${student.flag}</span></h2>
      <p><strong>Âge :</strong> ${student.age} ans (${student.dob})</p>
      <p><strong>Lieu de naissance :</strong> ${student.birthPlace}</p>
      <p><strong>Nationalité :</strong> ${student.nationality} ${student.flag}</p>

      <h3>💪 Coding Strengths</h3>
      <ul>${student.codingStrengths.map(s => `<li>${s}</li>`).join('')}</ul>

      <h3>⚠️ Coding Weaknesses</h3>
      <ul>${student.codingWeaknesses.map(w => `<li>${w}</li>`).join('')}</ul>

      <h3>🏆 Biggest Achievement</h3><p>${student.biggestAchievement}</p>

      <h3>🚀 Future Plans</h3><p>${student.futurePlans}</p>

      <h3>🎉 Fun Fact</h3><p>${student.funFact}</p>
    `;
  } else {
    details.innerHTML = `
      <h2>${student.name}</h2>
      ${student.email ? `<p><strong>Email:</strong> ${student.email}</p>` : ""}
      <p>${student.bio}</p>
    `;
  }

  modal.style.display = "flex";

  // Mettre Mounia en avant dans la galerie
  document.querySelectorAll(".student-card").forEach(card => card.classList.remove("mounia"));
  if (studentId === "MouniaBessam") {
    document.querySelector(".student-card[onclick*='MouniaBessam']").classList.add("mounia");
  }
}

// =======================
// FERMER LA MODALE
// =======================
function closeProfile() {
  document.getElementById("profile-modal").style.display = "none";
  document.querySelectorAll(".student-card").forEach(card => card.classList.remove("mounia"));
}

// =======================
// RECHERCHE D’ÉTUDIANTS
// =======================
function filterStudents() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const cards = document.querySelectorAll(".student-card");

  cards.forEach(card => {
    const name = card.querySelector("p").textContent.toLowerCase();
    card.style.display = name.includes(input) ? "block" : "none";
  });
}

// =======================
// FERMER LA MODALE EN CLIQUANT SUR LE FOND
// =======================
document.getElementById("profile-modal").addEventListener("click", function(e){
  if (e.target === this) {
    closeProfile();
  }
});
