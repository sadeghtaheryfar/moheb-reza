import { Flourish, FooterFrame } from "@/components/frames";
import { AparatIcon, GlobeIcon, InstagramIcon, TelegramIcon } from "@/components/icons";
import { Skyline } from "@/components/skyline";

const socials = [
  { label: "وب‌سایت", Icon: GlobeIcon },
  { label: "آپارات", Icon: AparatIcon },
  { label: "اینستاگرام", Icon: InstagramIcon },
  { label: "تلگرام", Icon: TelegramIcon },
];

export function Footer() {
  return (
    <footer className="footer">
      <FooterFrame />
      <span className="pattern pattern-footer-start" aria-hidden="true" />
      <span className="pattern pattern-footer-end" aria-hidden="true" />
      <div className="footer-inner">
        <div className="motto">
          <Flourish />
          <p>
            خدمت به زائران حضرت رضا <small>(علیه السلام)</small> افتخار ماست
          </p>
        </div>
        <span className="footer-div" aria-hidden="true" />
        <div className="socials">
          {socials.map(({ label, Icon }) => (
            <button key={label} type="button" aria-label={label}>
              <Icon />
            </button>
          ))}
        </div>
        <Skyline />
      </div>
    </footer>
  );
}
