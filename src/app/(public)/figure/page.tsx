import { getCategoryBySlug } from "@/modules/categories/get-category";
import { getPostByCategories } from "@/modules/pages/get-post";
import { notFound } from "next/navigation";
import { SectionCard } from "../_components/client/SectionCard";
import MiniDrawer from "../_components/MiniDrawer";
import { DatePicker } from "antd";
import { RedoOutlined } from "@ant-design/icons";
import CarouselImage from "@/components/client/pages/home/carousel-image";
import CarouselHomeEvent from "@/components/client/pages/home/carousel-home-event";
import { getEvents } from "@/modules/events/get-event";
import { SectionCard2 } from "../_components/client/SectionCard2";
import { SectionCard3 } from "../_components/client/SectionCard3";
import DatePickerDrawer from "../_components/client/DatePickerDrawer";
import { CelebrityGrid, ImageGrid, ImageHero } from "../_components/client/ImageGrid";
import FooterSile from "../_components/footer-slie";


export default async function Page({ params, searchParams }: {
  params: {};
  searchParams?: any;
}) {

  const date = searchParams['date'];

  const posts = await getPostByCategories('674c7e6db8a47c4bc9baf78c');

  const topImages = [
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
  ];

  const bottomImages = [
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
    'https://s3-alpha-sig.figma.com/img/cc53/4315/16f0adc9de29b6af5bde2747c98fa3cd?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LcqAe0qUm4T2Kh97a8vMx~nmckIxHrBIP8nJ7sjnc6-M015tjdgFyCZncVZXNlwcezAFMG1OUTK534y1j-lWzTU9JXbN4kFAyAZskeB6Ubq-jhqhaZZxbpbUy-6pkce0XNQ0LjYZpolcfWi6xMK-MFey7dLaxYmQWCTzTAgEA47H9iYlvkhEn~9pH5ghw0HhXylZzw7bQFj25RMVVHUu3Lzo7h6cknJphpeb2nkuP6JNlMm86UGOPo~Ku2GQHbKHm8vL~ncfR~Cio3SjEDCPoDdtcsfI8EInRsgxMqOhr1hiW9wiAD6eHcHLvTIiYwlhoeW2CQwZeOhqL0yU48Q6Lw__',
  ];
  const celebrities = [
    { imageUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/07d7b579f486e3642e12d0d935e0c50a7fe88f7936910a3098ab5ef8763de2de?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', name: 'Tóc Tiên', role: 'Ca sĩ' },
    { imageUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/b9ddb84f4915c546a9b24fa42447a5f8b7e8d3ff7226989e4143483e8a381f46?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', name: 'Ngô Thanh Vân', role: 'Diễn viên' },
    { imageUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/a647738a5ac7094817305adde3c454f75889f7e4fbe96e117788fa4cb2d191a1?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', name: 'Nguyễn Cao Kỳ Duyên', role: 'Hoa hậu' },
    { imageUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/a512027386cb088adc57c115b69a8169ab989573a9d3c94e78dd7ba0fd2a7f5d?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', name: 'Hà Trí Quang', role: 'Diễn viên' },
    { imageUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/cd30911e11651913a09575e9f5f333ff2820420de4b243aa89c380e63cd7b1a6?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', name: 'Hòa Hiệp', role: 'Diễn viên' }
  ];
  if (!posts) {
    return notFound();
  }

  return (
    <div className='w-full section-full'>
      <MiniDrawer />

      <div className='w-full flex-center'>
        <div className="flex flex-col justify-between mt-10 gap-10 session-width" >
          <div className="w-full flex justify-between items-center">
            <div className="font-merr-slice text-[#142A6C]" >
              Figure
            </div>
          </div>
          <ImageHero post={posts[0]} />

          <ImageGrid images={posts} />

          <div className="flex flex-col px-20 pt-10 pb-14 w-full text-center bg-indigo-50 max-md:px-5 max-md:max-w-full">
            <div className="self-center text-4xl font-bold tracking-wide text-blue-950">
              Nhân vật nổi bật
            </div>
            <CelebrityGrid celebrities={celebrities} />
          </div>

          <ImageGrid images={posts} />
        </div>

      </div>
      <FooterSile />
    </div>
  );
}
