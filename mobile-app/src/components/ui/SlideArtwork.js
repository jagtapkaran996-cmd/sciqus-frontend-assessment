import React from 'react';
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

/**
 * Native vector illustrations faithfully adapted from the web app's
 * `src/assets/carousel/*.svg` files plus bespoke Solution Gallery &
 * Engineering Standards artwork. Every gradient uses unique IDs per visualKey.
 */
export function SlideArtwork({ visualKey, width = '100%', height = '100%' }) {
  switch (visualKey) {
    case 'cloud':
      return <CloudSlideSvg width={width} height={height} />;
    case 'ai':
      return <AiSlideSvg width={width} height={height} />;
    case 'responsive':
      return <ResponsiveSlideSvg width={width} height={height} />;
    case 'studio':
      return <StudioSlideSvg width={width} height={height} />;
    case 'galleryCloud':
      return <GalleryCloudSvg width={width} height={height} />;
    case 'galleryAi':
      return <GalleryAiSvg width={width} height={height} />;
    case 'galleryMobile':
      return <GalleryMobileSvg width={width} height={height} />;
    case 'galleryStudio':
      return <GalleryStudioSvg width={width} height={height} />;
    case 'standardsBlueprint':
      return <StandardsBlueprintSvg width={width} height={height} />;
    default:
      return <CloudSlideSvg width={width} height={height} />;
  }
}

function CloudSlideSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="cloud_bg1" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#1E0829" />
          <Stop offset="55%" stopColor="#4C1A5C" />
          <Stop offset="100%" stopColor="#2E1065" />
        </LinearGradient>
        <RadialGradient id="cloud_glow1" cx="0.72" cy="0.35" r="0.55">
          <Stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
          <Stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="cloud_glow2" cx="0.25" cy="0.75" r="0.45">
          <Stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
          <Stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </RadialGradient>
        <LinearGradient id="cloud_cardGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
        </LinearGradient>
      </Defs>

      <Rect width="1280" height="720" fill="url(#cloud_bg1)" />
      <Rect width="1280" height="720" fill="url(#cloud_glow1)" />
      <Rect width="1280" height="720" fill="url(#cloud_glow2)" />

      <G stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1">
        <Path d="M0 120H1280M0 240H1280M0 360H1280M0 480H1280M0 600H1280" />
        <Path d="M160 0V720M320 0V720M480 0V720M640 0V720M800 0V720M960 0V720M1120 0V720" />
      </G>

      <Path
        d="M260 440 C420 260, 560 220, 690 310 S930 430, 1060 220"
        stroke="#C084FC"
        strokeWidth="3"
        strokeOpacity="0.55"
        strokeDasharray="8 8"
        fill="none"
      />
      <Path
        d="M220 310 C400 420, 620 430, 810 280 S990 210, 1110 340"
        stroke="#38BDF8"
        strokeWidth="2.5"
        strokeOpacity="0.5"
        fill="none"
      />

      <Rect x="370" y="135" width="540" height="360" rx="28" fill="url(#cloud_cardGrad)" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
      <Rect x="405" y="172" width="140" height="28" rx="14" fill="#7C3AED" fillOpacity="0.45" stroke="#D8B4FE" strokeOpacity="0.5" />
      <Circle cx="426" cy="186" r="5" fill="#38BDF8" />
      <Rect x="442" y="182" width="84" height="8" rx="4" fill="#F3E8FF" fillOpacity="0.85" />

      <G transform="translate(475, 235)">
        <Rect x="0" y="0" width="330" height="58" rx="14" fill="#FFFFFF" fillOpacity="0.14" stroke="#E9D5FF" strokeOpacity="0.35" />
        <Circle cx="30" cy="29" r="9" fill="#34D399" />
        <Rect x="54" y="21" width="140" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.85" />
        <Rect x="225" y="21" width="76" height="10" rx="5" fill="#C084FC" fillOpacity="0.7" />

        <Rect x="0" y="76" width="330" height="58" rx="14" fill="#FFFFFF" fillOpacity="0.11" stroke="#E9D5FF" strokeOpacity="0.28" />
        <Circle cx="30" cy="105" r="9" fill="#38BDF8" />
        <Rect x="54" y="97" width="165" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.78" />
        <Rect x="240" y="97" width="61" height="10" rx="5" fill="#38BDF8" fillOpacity="0.65" />

        <Rect x="0" y="152" width="330" height="58" rx="14" fill="#FFFFFF" fillOpacity="0.09" stroke="#E9D5FF" strokeOpacity="0.24" />
        <Circle cx="30" cy="181" r="9" fill="#C084FC" />
        <Rect x="54" y="173" width="120" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.7" />
        <Rect x="195" y="173" width="106" height="10" rx="5" fill="#34D399" fillOpacity="0.65" />
      </G>

      <Rect x="130" y="210" width="195" height="130" rx="20" fill="url(#cloud_cardGrad)" stroke="#FFFFFF" strokeOpacity="0.2" />
      <Circle cx="172" cy="252" r="18" fill="#7C3AED" fillOpacity="0.65" />
      <Rect x="155" y="290" width="120" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.75" />
      <Rect x="155" y="310" width="82" height="8" rx="4" fill="#E9D5FF" fillOpacity="0.5" />

      <Rect x="955" y="270" width="205" height="145" rx="20" fill="url(#cloud_cardGrad)" stroke="#FFFFFF" strokeOpacity="0.2" />
      <Rect x="985" y="305" width="90" height="10" rx="5" fill="#38BDF8" fillOpacity="0.85" />
      <Rect x="985" y="332" width="145" height="44" rx="10" fill="#1E0829" fillOpacity="0.45" />
      <Path d="M1000 364 L1030 348 L1060 356 L1095 338 L1115 344" stroke="#34D399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      <Circle cx="260" cy="440" r="9" fill="#C084FC" />
      <Circle cx="1060" cy="220" r="9" fill="#38BDF8" />
      <Circle cx="220" cy="310" r="7" fill="#38BDF8" />
    </Svg>
  );
}

function AiSlideSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="ai_bg2" x1="0" y1="720" x2="1280" y2="0" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#0F172A" />
          <Stop offset="50%" stopColor="#3B0764" />
          <Stop offset="100%" stopColor="#1E1B4B" />
        </LinearGradient>
        <RadialGradient id="ai_glow" cx="0.5" cy="0.45" r="0.5">
          <Stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.5" />
          <Stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </RadialGradient>
        <LinearGradient id="ai_waveGrad" x1="0" y1="0" x2="1280" y2="0" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#38BDF8" />
          <Stop offset="50%" stopColor="#C084FC" />
          <Stop offset="100%" stopColor="#F472B6" />
        </LinearGradient>
      </Defs>

      <Rect width="1280" height="720" fill="url(#ai_bg2)" />
      <Rect width="1280" height="720" fill="url(#ai_glow)" />

      <Path d="M0 440 C240 310, 420 530, 660 380 S1040 240, 1280 390" stroke="url(#ai_waveGrad)" strokeWidth="4" strokeOpacity="0.7" fill="none" />
      <Path d="M0 480 C280 370, 470 570, 710 420 S1060 300, 1280 430" stroke="url(#ai_waveGrad)" strokeWidth="2" strokeOpacity="0.35" fill="none" />

      <Rect x="210" y="110" width="860" height="445" rx="28" fill="#FFFFFF" fillOpacity="0.08" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.5" />

      <Rect x="250" y="150" width="250" height="170" rx="18" fill="#0F172A" fillOpacity="0.55" stroke="#A78BFA" strokeOpacity="0.35" />
      <Circle cx="292" cy="195" r="18" fill="#7C3AED" />
      <Rect x="324" y="185" width="120" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.85" />
      <Rect x="324" y="203" width="80" height="7" rx="3.5" fill="#C4B5FD" fillOpacity="0.6" />
      <Rect x="280" y="242" width="190" height="12" rx="6" fill="#1E293B" />
      <Rect x="280" y="242" width="142" height="12" rx="6" fill="url(#ai_waveGrad)" />
      <Rect x="280" y="272" width="190" height="12" rx="6" fill="#1E293B" />
      <Rect x="280" y="272" width="166" height="12" rx="6" fill="#38BDF8" />

      <Rect x="250" y="340" width="250" height="175" rx="18" fill="#0F172A" fillOpacity="0.55" stroke="#38BDF8" strokeOpacity="0.3" />
      <G stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="2">
        <Line x1="305" y1="395" x2="375" y2="425" />
        <Line x1="305" y1="455" x2="375" y2="425" />
        <Line x1="375" y1="425" x2="445" y2="395" />
        <Line x1="375" y1="425" x2="445" y2="460" />
      </G>
      <Circle cx="305" cy="395" r="11" fill="#38BDF8" />
      <Circle cx="305" cy="455" r="11" fill="#C084FC" />
      <Circle cx="375" cy="425" r="15" fill="#7C3AED" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
      <Circle cx="445" cy="395" r="11" fill="#34D399" />
      <Circle cx="445" cy="460" r="11" fill="#F472B6" />

      <Rect x="525" y="150" width="505" height="365" rx="18" fill="#0F172A" fillOpacity="0.55" stroke="#FFFFFF" strokeOpacity="0.18" />
      <Rect x="560" y="185" width="160" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.85" />
      <Rect x="560" y="208" width="100" height="8" rx="4" fill="#94A3B8" fillOpacity="0.7" />
      <Rect x="910" y="182" width="85" height="28" rx="14" fill="#7C3AED" fillOpacity="0.5" stroke="#C084FC" />

      <G transform="translate(565, 255)">
        <Rect x="0" y="120" width="38" height="100" rx="8" fill="#7C3AED" fillOpacity="0.65" />
        <Rect x="62" y="75" width="38" height="145" rx="8" fill="#8B5CF6" fillOpacity="0.78" />
        <Rect x="124" y="95" width="38" height="125" rx="8" fill="#A855F7" fillOpacity="0.7" />
        <Rect x="186" y="38" width="38" height="182" rx="8" fill="#38BDF8" fillOpacity="0.85" />
        <Rect x="248" y="62" width="38" height="158" rx="8" fill="#C084FC" fillOpacity="0.85" />
        <Rect x="310" y="20" width="38" height="200" rx="8" fill="url(#ai_waveGrad)" />
        <Rect x="372" y="50" width="38" height="170" rx="8" fill="#34D399" fillOpacity="0.8" />
      </G>
    </Svg>
  );
}

function ResponsiveSlideSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="resp_bg3" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#311042" />
          <Stop offset="55%" stopColor="#5B1D6E" />
          <Stop offset="100%" stopColor="#1E1B4B" />
        </LinearGradient>
        <RadialGradient id="resp_spot3" cx="0.6" cy="0.4" r="0.55">
          <Stop offset="0%" stopColor="#E879F9" stopOpacity="0.28" />
          <Stop offset="100%" stopColor="#E879F9" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Rect width="1280" height="720" fill="url(#resp_bg3)" />
      <Rect width="1280" height="720" fill="url(#resp_spot3)" />

      <Rect x="190" y="105" width="760" height="470" rx="24" fill="#F8FAFC" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
      <Rect x="190" y="105" width="760" height="48" rx="24" fill="#EDE9FE" />
      <Rect x="190" y="135" width="760" height="18" fill="#EDE9FE" />
      <Circle cx="226" cy="129" r="7" fill="#F43F5E" />
      <Circle cx="250" cy="129" r="7" fill="#F59E0B" />
      <Circle cx="274" cy="129" r="7" fill="#10B981" />
      <Rect x="330" y="119" width="320" height="20" rx="10" fill="#FFFFFF" />

      <Rect x="218" y="176" width="150" height="370" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
      <Rect x="236" y="200" width="114" height="16" rx="8" fill="#5B1D6E" />
      <Rect x="236" y="236" width="96" height="10" rx="5" fill="#CBD5E1" />
      <Rect x="236" y="264" width="108" height="10" rx="5" fill="#E2E8F0" />
      <Rect x="236" y="292" width="88" height="10" rx="5" fill="#E2E8F0" />

      <Rect x="390" y="176" width="530" height="170" rx="16" fill="#5B1D6E" />
      <Rect x="420" y="210" width="210" height="16" rx="8" fill="#FFFFFF" fillOpacity="0.9" />
      <Rect x="420" y="242" width="290" height="10" rx="5" fill="#E9D5FF" fillOpacity="0.75" />
      <Rect x="420" y="276" width="120" height="34" rx="10" fill="#38BDF8" />

      <Rect x="390" y="366" width="255" height="180" rx="16" fill="#FFFFFF" stroke="#E2E8F0" />
      <Rect x="415" y="395" width="110" height="12" rx="6" fill="#7C3AED" />
      <Rect x="415" y="424" width="195" height="80" rx="10" fill="#F1F5F9" />

      <Rect x="665" y="366" width="255" height="180" rx="16" fill="#FFFFFF" stroke="#E2E8F0" />
      <Rect x="690" y="395" width="130" height="12" rx="6" fill="#0284C7" />
      <Rect x="690" y="424" width="195" height="80" rx="10" fill="#F1F5F9" />

      <Rect x="845" y="190" width="245" height="430" rx="34" fill="#0F172A" stroke="#C084FC" strokeWidth="4" />
      <Rect x="861" y="212" width="213" height="386" rx="22" fill="#F8FAFC" />
      <Rect x="935" y="220" width="65" height="8" rx="4" fill="#CBD5E1" />

      <Rect x="879" y="245" width="177" height="92" rx="14" fill="#7C3AED" />
      <Rect x="895" y="266" width="100" height="12" rx="6" fill="#FFFFFF" />
      <Rect x="895" y="290" width="135" height="8" rx="4" fill="#E9D5FF" />

      <Rect x="879" y="355" width="177" height="72" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
      <Circle cx="905" cy="391" r="14" fill="#F3E8FF" />
      <Rect x="930" y="381" width="102" height="9" rx="4.5" fill="#334155" />
      <Rect x="930" y="397" width="76" height="7" rx="3.5" fill="#94A3B8" />

      <Rect x="879" y="443" width="177" height="72" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
      <Circle cx="905" cy="479" r="14" fill="#E0F2FE" />
      <Rect x="930" y="469" width="96" height="9" rx="4.5" fill="#334155" />
      <Rect x="930" y="485" width="84" height="7" rx="3.5" fill="#94A3B8" />

      <Rect x="879" y="532" width="177" height="44" rx="12" fill="#5B1D6E" />
    </Svg>
  );
}

function StudioSlideSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="studio_bg4" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#1E1028" />
          <Stop offset="50%" stopColor="#3D1649" />
          <Stop offset="100%" stopColor="#0F172A" />
        </LinearGradient>
        <RadialGradient id="studio_glow" cx="0.32" cy="0.38" r="0.5">
          <Stop offset="0%" stopColor="#C084FC" stopOpacity="0.35" />
          <Stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Rect width="1280" height="720" fill="url(#studio_bg4)" />
      <Rect width="1280" height="720" fill="url(#studio_glow)" />

      <Circle cx="640" cy="340" r="260" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="2" fill="none" />
      <Circle cx="640" cy="340" r="190" stroke="#C084FC" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="10 10" fill="none" />

      <Rect x="135" y="210" width="220" height="190" rx="22" fill="#FFFFFF" fillOpacity="0.09" stroke="#E9D5FF" strokeOpacity="0.3" />
      <Circle cx="185" cy="260" r="20" fill="#7C3AED" />
      <Rect x="165" y="302" width="140" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.85" />
      <Rect x="165" y="328" width="160" height="8" rx="4" fill="#CBD5E1" fillOpacity="0.6" />
      <Rect x="165" y="346" width="115" height="8" rx="4" fill="#CBD5E1" fillOpacity="0.5" />

      <Path d="M355 305 H425" stroke="#38BDF8" strokeWidth="3" strokeDasharray="6 6" fill="none" />
      <Circle cx="390" cy="305" r="6" fill="#38BDF8" />

      <Rect x="425" y="155" width="430" height="295" rx="26" fill="#FFFFFF" fillOpacity="0.13" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
      <Rect x="460" y="192" width="130" height="26" rx="13" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" />
      <Rect x="480" y="201" width="90" height="8" rx="4" fill="#E0F2FE" />

      <Rect x="460" y="242" width="170" height="170" rx="16" fill="#0F172A" fillOpacity="0.65" />
      <Rect x="480" y="268" width="95" height="8" rx="4" fill="#C084FC" />
      <Rect x="480" y="290" width="125" height="8" rx="4" fill="#38BDF8" />
      <Rect x="480" y="312" width="80" height="8" rx="4" fill="#34D399" />
      <Rect x="480" y="334" width="115" height="8" rx="4" fill="#94A3B8" />
      <Rect x="480" y="356" width="70" height="8" rx="4" fill="#F472B6" />

      <Rect x="650" y="242" width="170" height="170" rx="16" fill="#FFFFFF" fillOpacity="0.1" />
      <Circle cx="735" cy="306" r="34" fill="#7C3AED" fillOpacity="0.7" stroke="#E9D5FF" strokeWidth="2" />
      <Path d="M722 306 L732 316 L750 296" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Rect x="685" y="362" width="100" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.85" />
      <Rect x="702" y="382" width="66" height="7" rx="3.5" fill="#E9D5FF" fillOpacity="0.65" />

      <Path d="M855 305 H925" stroke="#34D399" strokeWidth="3" strokeDasharray="6 6" fill="none" />
      <Circle cx="890" cy="305" r="6" fill="#34D399" />

      <Rect x="925" y="210" width="220" height="190" rx="22" fill="#FFFFFF" fillOpacity="0.09" stroke="#E9D5FF" strokeOpacity="0.3" />
      <Circle cx="975" cy="260" r="20" fill="#0284C7" />
      <Rect x="955" y="302" width="135" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.85" />
      <Rect x="955" y="328" width="155" height="8" rx="4" fill="#CBD5E1" fillOpacity="0.6" />
      <Rect x="955" y="346" width="110" height="8" rx="4" fill="#CBD5E1" fillOpacity="0.5" />
    </Svg>
  );
}

function GalleryCloudSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="gc_bg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#260830" />
          <Stop offset="100%" stopColor="#5B1D6E" />
        </LinearGradient>
      </Defs>
      <Rect width="800" height="450" fill="url(#gc_bg)" />
      <Circle cx="650" cy="90" r="140" fill="#A855F7" fillOpacity="0.22" />
      <Circle cx="160" cy="370" r="120" fill="#38BDF8" fillOpacity="0.16" />
      <Rect x="120" y="80" width="560" height="290" rx="22" fill="#FFFFFF" fillOpacity="0.1" stroke="#E9CCF3" strokeOpacity="0.3" />
      <Rect x="160" y="120" width="220" height="90" rx="14" fill="#0F172A" fillOpacity="0.55" stroke="#C084FC" strokeOpacity="0.4" />
      <Circle cx="195" cy="165" r="16" fill="#34D399" />
      <Rect x="225" y="152" width="120" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.9" />
      <Rect x="225" y="172" width="85" height="8" rx="4" fill="#D8A3EA" fillOpacity="0.7" />
      <Rect x="420" y="120" width="220" height="90" rx="14" fill="#0F172A" fillOpacity="0.55" stroke="#38BDF8" strokeOpacity="0.4" />
      <Circle cx="455" cy="165" r="16" fill="#38BDF8" />
      <Rect x="485" y="152" width="120" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.9" />
      <Rect x="485" y="172" width="95" height="8" rx="4" fill="#BAE6FD" fillOpacity="0.7" />
      <Rect x="160" y="238" width="480" height="96" rx="14" fill="#FFFFFF" fillOpacity="0.08" stroke="#FFFFFF" strokeOpacity="0.18" />
      <Path d="M195 304 L275 270 L355 288 L455 256 L550 274 L605 250" stroke="#34D399" strokeWidth="4" strokeLinecap="round" fill="none" />
      <Circle cx="275" cy="270" r="6" fill="#34D399" />
      <Circle cx="455" cy="256" r="6" fill="#38BDF8" />
      <Circle cx="605" cy="250" r="6" fill="#C084FC" />
    </Svg>
  );
}

function GalleryAiSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="ga_bg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#0F172A" />
          <Stop offset="60%" stopColor="#3D1649" />
          <Stop offset="100%" stopColor="#1E1B4B" />
        </LinearGradient>
      </Defs>
      <Rect width="800" height="450" fill="url(#ga_bg)" />
      <Path d="M40 310 C180 200, 320 380, 460 240 S660 150, 770 250" stroke="#C084FC" strokeWidth="4" fill="none" strokeOpacity="0.7" />
      <G stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="2">
        <Line x1="210" y1="145" x2="360" y2="215" />
        <Line x1="210" y1="290" x2="360" y2="215" />
        <Line x1="360" y1="215" x2="530" y2="155" />
        <Line x1="360" y1="215" x2="530" y2="285" />
      </G>
      <Circle cx="210" cy="145" r="22" fill="#7C3AED" stroke="#E9CCF3" strokeWidth="2" />
      <Circle cx="210" cy="290" r="22" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2" />
      <Circle cx="360" cy="215" r="32" fill="#9F42C4" stroke="#FFFFFF" strokeWidth="3" />
      <Circle cx="530" cy="155" r="22" fill="#34D399" stroke="#D1FAE5" strokeWidth="2" />
      <Circle cx="530" cy="285" r="22" fill="#F472B6" stroke="#FCE7F3" strokeWidth="2" />
      <Rect x="595" y="120" width="120" height="205" rx="16" fill="#FFFFFF" fillOpacity="0.1" stroke="#FFFFFF" strokeOpacity="0.2" />
      <Rect x="615" y="220" width="22" height="80" rx="6" fill="#C084FC" />
      <Rect x="646" y="175" width="22" height="125" rx="6" fill="#38BDF8" />
      <Rect x="677" y="148" width="22" height="152" rx="6" fill="#34D399" />
    </Svg>
  );
}

function GalleryMobileSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="gm_bg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#3D1649" />
          <Stop offset="100%" stopColor="#1E1B4B" />
        </LinearGradient>
      </Defs>
      <Rect width="800" height="450" fill="url(#gm_bg)" />
      <Rect x="165" y="70" width="185" height="320" rx="28" fill="#0F172A" stroke="#C084FC" strokeWidth="3" />
      <Rect x="179" y="88" width="157" height="284" rx="18" fill="#F8FAFC" />
      <Rect x="193" y="108" width="129" height="62" rx="12" fill="#5B1D6E" />
      <Rect x="205" y="124" width="76" height="10" rx="5" fill="#FFFFFF" />
      <Rect x="205" y="142" width="98" height="7" rx="3.5" fill="#E9CCF3" />
      <Rect x="193" y="184" width="129" height="50" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
      <Rect x="193" y="246" width="129" height="50" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
      <Rect x="193" y="310" width="129" height="38" rx="10" fill="#7F28A3" />

      <Rect x="410" y="95" width="250" height="260" rx="20" fill="#FFFFFF" fillOpacity="0.1" stroke="#FFFFFF" strokeOpacity="0.24" />
      <Rect x="438" y="130" width="120" height="14" rx="7" fill="#FFFFFF" fillOpacity="0.9" />
      <Rect x="438" y="158" width="180" height="10" rx="5" fill="#D8A3EA" fillOpacity="0.7" />
      <Rect x="438" y="195" width="194" height="56" rx="12" fill="#0F172A" fillOpacity="0.45" />
      <Circle cx="468" cy="223" r="14" fill="#34D399" />
      <Rect x="494" y="217" width="110" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.85" />
      <Rect x="438" y="270" width="110" height="38" rx="10" fill="#38BDF8" />
    </Svg>
  );
}

function GalleryStudioSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="gs_bg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#1E0829" />
          <Stop offset="100%" stopColor="#0F172A" />
        </LinearGradient>
      </Defs>
      <Rect width="800" height="450" fill="url(#gs_bg)" />
      <Circle cx="400" cy="225" r="165" stroke="#C084FC" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="8 8" fill="none" />
      <Rect x="110" y="150" width="150" height="150" rx="20" fill="#FFFFFF" fillOpacity="0.1" stroke="#E9CCF3" strokeOpacity="0.3" />
      <Circle cx="185" cy="205" r="24" fill="#7C3AED" />
      <Rect x="145" y="248" width="80" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.85" />

      <Path d="M260 225 H325" stroke="#38BDF8" strokeWidth="3" strokeDasharray="6 6" fill="none" />

      <Rect x="325" y="125" width="150" height="200" rx="22" fill="#FFFFFF" fillOpacity="0.15" stroke="#FFFFFF" strokeOpacity="0.35" />
      <Circle cx="400" cy="200" r="30" fill="#34D399" fillOpacity="0.85" />
      <Path d="M386 200 L396 210 L415 190" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Rect x="355" y="254" width="90" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.9" />
      <Rect x="368" y="274" width="64" height="8" rx="4" fill="#D8A3EA" fillOpacity="0.7" />

      <Path d="M475 225 H540" stroke="#34D399" strokeWidth="3" strokeDasharray="6 6" fill="none" />

      <Rect x="540" y="150" width="150" height="150" rx="20" fill="#FFFFFF" fillOpacity="0.1" stroke="#38BDF8" strokeOpacity="0.35" />
      <Circle cx="615" cy="205" r="24" fill="#0284C7" />
      <Rect x="575" y="248" width="80" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.85" />
    </Svg>
  );
}

function StandardsBlueprintSvg({ width, height }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 600 180" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="sb_bg" x1="0" y1="0" x2="600" y2="180" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#3D1649" />
          <Stop offset="100%" stopColor="#1E1B4B" />
        </LinearGradient>
      </Defs>
      <Rect width="600" height="180" rx="16" fill="url(#sb_bg)" />
      <G stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1">
        <Path d="M0 45H600M0 90H600M0 135H600" />
        <Path d="M100 0V180M200 0V180M300 0V180M400 0V180M500 0V180" />
      </G>
      <Path d="M70 90 H530" stroke="#C084FC" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="6 6" fill="none" />
      <Circle cx="100" cy="90" r="22" fill="#7C3AED" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
      <Circle cx="200" cy="90" r="22" fill="#9F42C4" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
      <Circle cx="300" cy="90" r="26" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2.5" />
      <Circle cx="400" cy="90" r="22" fill="#34D399" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
      <Circle cx="500" cy="90" r="22" fill="#BE6DDC" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
    </Svg>
  );
}
