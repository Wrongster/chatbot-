export const gutHealthTips = [
  "Incorporate a variety of fiber-rich foods like fruits, vegetables, and whole grains to feed your beneficial gut bacteria.",
  "Stay hydrated by drinking plenty of water throughout the day, which aids digestion and nutrient absorption.",
  "Consider adding fermented foods like yogurt, kefir, or kimchi to your diet to introduce probiotics.",
  "Manage stress through mindfulness, meditation, or yoga, as stress can negatively impact your gut microbiome.",
  "Aim for 7-9 hours of quality sleep per night, as sleep is crucial for gut repair and maintenance.",
  "Limit processed foods, artificial sweeteners, and excessive sugar, which can disrupt gut balance.",
  "Chew your food thoroughly to ease the digestive process for your stomach and intestines.",
  "Pay attention to how your body reacts to different foods and consider an elimination diet if you suspect food sensitivities."
];

export const glossaryTerms = [
  {
    term: "Microbiome",
    definition: "The community of trillions of microorganisms, including bacteria, viruses, and fungi, that live in your gut. A diverse and balanced microbiome is key to good health."
  },
  {
    term: "Probiotics",
    definition: "Live beneficial bacteria found in certain foods or supplements. They can help restore the natural balance of your gut bacteria."
  },
  {
    term: "Prebiotics",
    definition: "A type of dietary fiber that feeds the 'good' bacteria in your gut. Sources include onions, garlic, bananas, and whole grains."
  },
  {
    term: "Leaky Gut",
    definition: "A condition where the lining of the small intestine becomes damaged, allowing undigested food particles and toxins to pass into the bloodstream, potentially causing inflammation."
  },
  {
    term: "SIBO (Small Intestinal Bacterial Overgrowth)",
    definition: "A condition where there is an excessive amount of bacteria in the small intestine, leading to symptoms like bloating, gas, and abdominal pain."
  },
  {
    term: "Fermented Foods",
    definition: "Foods that have undergone a process of controlled microbial growth. Examples include yogurt, kimchi, sauerkraut, and kombucha, which are often rich in probiotics."
  }
];

export const symptomCheckerData: Record<string, { possibleCauses: string[], recommendations: string[] }> = {
  "Bloating": {
    possibleCauses: ["Gas buildup", "Constipation", "Food intolerances (e.g., lactose, gluten)", "SIBO"],
    recommendations: ["Try gentle movement like walking", "Drink peppermint tea", "Avoid carbonated drinks", "Consider a low-FODMAP diet under guidance if persistent."]
  },
  "Constipation": {
    possibleCauses: ["Low fiber intake", "Dehydration", "Lack of physical activity", "Medication side effects"],
    recommendations: ["Increase fiber intake gradually", "Drink more water", "Engage in regular exercise", "Consider a magnesium supplement."]
  },
  "Diarrhea": {
    possibleCauses: ["Infection", "Food poisoning", "Food intolerances", "Irritable Bowel Syndrome (IBS)"],
    recommendations: ["Stay hydrated with water and electrolytes", "Eat bland foods like bananas, rice, and toast (BRAT diet)", "Avoid dairy, fatty, and spicy foods.", "Consult a doctor if it lasts more than a few days."]
  },
  "Heartburn": {
    possibleCauses: ["Acid reflux (GERD)", "Spicy or fatty foods", "Overeating", "Hiatal hernia"],
    recommendations: ["Avoid trigger foods", "Eat smaller, more frequent meals", "Don't lie down immediately after eating", "Elevate the head of your bed."]
  },
  "Food Sensitivities": {
    possibleCauses: ["Leaky gut syndrome", "Enzyme deficiencies (e.g., lactase)", "Imbalance in gut flora"],
    recommendations: ["Keep a food diary to identify triggers", "Try an elimination diet with professional guidance", "Focus on healing the gut lining with nutrient-dense foods."]
  }
};

export const resourceLibrary = [
  {
    title: "Gut Health: Why It's Important",
    source: "Healthline",
    url: "https://www.healthline.com/nutrition/gut-microbiome-and-health",
    description: "A comprehensive overview of the gut microbiome and its impact on overall health."
  },
  {
    title: "Digestive Health",
    source: "Mayo Clinic",
    url: "https://www.mayoclinic.org/healthy-lifestyle/digestive-health/basics/hbc-20049449",
    description: "Expert advice and information on maintaining a healthy digestive system from the Mayo Clinic."
  },
  {
    title: "Probiotics: What You Need to Know",
    source: "NIH",
    url: "https://www.nccih.nih.gov/health/probiotics-what-you-need-to-know",
    description: "A fact sheet from the National Institutes of Health explaining what probiotics are and how they work."
  }
];
