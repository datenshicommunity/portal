import React, { useState } from "react";
import { FaFacebook, FaTelegram, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { MdCheck, MdLink } from "react-icons/md";
import {
  FacebookShareButton,
  TelegramShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share";

// The !important classes override the inline reset react-share puts on its buttons.
const buttonClass =
  "inline-flex items-center gap-2 h-10 !px-4 rounded-full !border !border-solid !border-white/25 !text-[14px] !font-bold hover:!bg-primary-500 transition-colors";

function ShareButtons({ title, url }: { title: string; url: string }) {
  // Holds the copied URL, so the label resets by itself on another post.
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const copied = copiedUrl === url;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  return (
    <div className="mt-8">
      <div className="text-h4 font-bold mb-4">Share</div>
      <div className="flex flex-wrap gap-2">
        <WhatsappShareButton url={url} title={title} className={buttonClass}>
          <FaWhatsapp size={18} /> WhatsApp
        </WhatsappShareButton>
        <TelegramShareButton url={url} title={title} className={buttonClass}>
          <FaTelegram size={18} /> Telegram
        </TelegramShareButton>
        <TwitterShareButton
          url={url}
          title={title}
          hashtags={["Datenshi", "osu"]}
          className={buttonClass}
        >
          <FaXTwitter size={18} /> X
        </TwitterShareButton>
        <FacebookShareButton url={url} hashtag="#DatenshiOsu" className={buttonClass}>
          <FaFacebook size={18} /> Facebook
        </FacebookShareButton>
        <button type="button" onClick={copyLink} className={buttonClass} aria-live="polite">
          {copied ? <MdCheck size={18} /> : <MdLink size={18} />}
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}

export default ShareButtons;
