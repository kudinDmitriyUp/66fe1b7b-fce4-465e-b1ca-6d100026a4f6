"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Mail, MessageCircle, Target, Zap } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="medium"
      sizing="medium"
      background="aurora"
      cardStyle="layered-gradient"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="outline"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "About", id: "about" },
            { name: "Training", id: "feature" },
            { name: "Testimonials", id: "testimonial" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Pugilato Roma"
          button={{
            text: "Join Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Pugilato Roma"
          description="Allenati con i migliori. Il club di boxe più storico di Roma, dove tradizione e passione si incontrano per formare campioni."
          tag="Boxing Club Roma"
          tagIcon={Zap}
          mediaItems={[
            {
              imageSrc: "https://pixabay.com/get/g0c853f59c1ce3192a4637ffe98ef5c6c95f3a9715a543069a6d927e7f4325a3529ab3fdd0df4be11107b2b300a3edf408738507f8d45d04828fd4ad7abc079bc_1280.jpg",
              imageAlt: "Boxing training at Pugilato Roma"
            },
            {
              imageSrc: "https://pixabay.com/get/ga48d9a078cb8093caeb665cc54abea0fb2924d2d059acc92079561d01309707eab4ca0a71fce71ed94b06a6a4ded6761e77b921336de01edcde253abd024f815_1280.jpg",
              imageAlt: "Boxing gloves and ring"
            },
            {
              imageSrc: "https://pixabay.com/get/gc4db873e9cf8983f9925cacbc424268ff9e60f198dd851f222593b2697da6247a109fbd9b24dd22b861277502313daed24deb150fce85801ccb038106400f063_1280.jpg",
              imageAlt: "Gym equipment and punching bags"
            },
            {
              imageSrc: "https://pixabay.com/get/g9ff9aec45d7ed72ad15a43ae7547b7b5f99b2d40b0df6770cad1cff571c47d7a12aede9cf4289bcbbd5c3422c58fd69a91bc3b153f41ed7e6d68cd74eebf7821_1280.jpg",
              imageAlt: "Boxing workout session"
            },
            {
              imageSrc: "https://pixabay.com/get/g4e2772ebf85078491204dca951502fd2c642af919b891e27cb448eff67fdaf93d4e449849e0729bcb725a1c1a73889a5a61107dc1271070cd6e68e2c557ef327_1280.jpg",
              imageAlt: "Boxing coaching session"
            }
          ]}
          buttons={[
            {
              text: "Inizia Ora",
              href: "contact"
            },
            {
              text: "Scopri di Più",
              href: "about"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="La Nostra Storia"
          description={[
            "Dal 1965, Pugilato Roma è il punto di riferimento per la boxe nella Capitale. Situato nel cuore di Roma, il nostro club ha formato generazioni di pugili, dai principianti ai professionisti.",
            "La nostra missione è quella di trasmettere i valori dello sport: disciplina, rispetto, determinazione e fair play. Ogni giorno lavoriamo per creare un ambiente dove tutti possano crescere e raggiungere i propri obiettivi."
          ]}
          buttons={[
            {
              text: "La Nostra Filosofia",
              href: "feature"
            }
          ]}
          showBorder={true}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardOne
          title="I Nostri Corsi"
          description="Programmi di allenamento personalizzati per ogni livello, dai principianti ai pugili professionisti"
          tag="Training"
          tagIcon={Target}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          features={[
            {
              title: "Preparazione Atletica",
              description: "Sviluppo della forza, resistenza e agilità attraverso allenamenti mirati e personalizzati per ogni boxer.",
              imageSrc: "https://pixabay.com/get/g5cbcce34092b70ea31228adbc50bdc510b62470952123a68770a192c39e421a64d00811bf304e5c22c18da53dde384e792de84a6b1fcfc55b065ad755e39887f_1280.jpg",
              imageAlt: "Strength training for boxing"
            },
            {
              title: "Tecnica Pugilistica",
              description: "Apprendimento delle tecniche fondamentali: jab, cross, hook e uppercut. Perfezionamento dello stile e della strategia.",
              imageSrc: "https://pixabay.com/get/g5981aa5743a2153faa3dbfd9c3df7042fc1218eec7599cb3c7f02fffdade99c50fe5d7f98982bb6b0fad3d55cb1faa1e6af2d9e3c71a2015ded90d148ffb8448_1280.jpg",
              imageAlt: "Boxing technique training"
            },
            {
              title: "Cardio Boxing",
              description: "Allenamenti ad alta intensità che combinano tecniche di boxe con esercizi cardiovascolari per il fitness completo.",
              imageSrc: "https://pixabay.com/get/g387a4f815bc5361f6d165d262874f736c30e6006e3efaebf836a8e9a82807bc5f2f4c9fb1d0b676bcc230f19641c0f31821670900c54faa1e8d7f48b97749878_1280.jpg",
              imageAlt: "Cardio boxing workout"
            },
            {
              title: "Preparazione Gare",
              description: "Coaching specializzato per competizioni amatoriali e professionali. Strategia, tattica e preparazione mentale.",
              imageSrc: "https://pixabay.com/get/g273f56385e7fe95f63d5e4f05e2a40c5cb3587685db997233180ae9abac0cc8d7f17ccac3785ec8737b87f4c3d9472fe09e9776bf6cd0fd8cad284453bf86c44_1280.jpg",
              imageAlt: "Competition preparation training"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="Cosa Dicono i Nostri Atleti"
          description="Le testimonianze di chi ha scelto Pugilato Roma per la propria crescita sportiva"
          tag="Testimonianze"
          tagIcon={MessageCircle}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Marco Rossi",
              role: "Pugile Amatoriale",
              company: "Categoria 75kg",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g75f2f035ade8c40a8f815b2f417f6a9bea5510d9f462c5cf24931aa7809b6af2cb2d8c959be6dac7be40861109f1a0d6bfa59f13264154edf139adb019d97b6d_1280.jpg",
              imageAlt: "Marco Rossi boxer"
            },
            {
              id: "2",
              name: "Giulia Bianchi",
              role: "Fitness Boxing",
              company: "Corso Cardio",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g63a304fe33f1e8df4ecc48b6965f41541250db1ec331a13a29ca77109fb6fe6fb027e1bdb82c9495667357fe3f8e43d92dd116ec7e086b0f5195b94c4d26356c_1280.jpg",
              imageAlt: "Giulia Bianchi fitness boxer"
            },
            {
              id: "3",
              name: "Antonio Verdi",
              role: "Allenatore",
              company: "Staff Tecnico",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g5d640a4592d57ab0bef8abef1656161b7fb7698507b086c4f386f140461d4040a510fc2786f4f4850e1cddfb5a3e1202_1280.jpg",
              imageAlt: "Antonio Verdi boxing coach"
            },
            {
              id: "4",
              name: "Sofia Romano",
              role: "Junior",
              company: "Categoria Youth",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gb32a2a75b177cc3a32168b6a0a387c81124244bf946948b43f7b0fe473775e572b79a0f7bb65609c407bbe8e7dae79c622c1a50e74546a0eca297d012f262818_1280.jpg",
              imageAlt: "Sofia Romano young boxer"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Contattaci"
          tagIcon={Mail}
          title="Inizia il Tuo Percorso"
          description="Unisciti alla famiglia di Pugilato Roma. Compila il form per ricevere informazioni sui nostri corsi e orari di allenamento."
          inputPlaceholder="La tua email"
          buttonText="Iscriviti"
          termsText="Cliccando Iscriviti accetti di ricevere informazioni sui nostri corsi e attività. Privacy garantita."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Pugilato Roma"
          columns={[
            {
              items: [
                { label: "Chi Siamo", href: "about" },
                { label: "I Nostri Corsi", href: "feature" },
                { label: "Orari", href: "contact" }
              ]
            },
            {
              items: [
                { label: "Testimonials", href: "testimonial" },
                { label: "Contatti", href: "contact" },
                { label: "Privacy Policy", href: "privacy" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}