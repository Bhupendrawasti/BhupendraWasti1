// ==================== themes.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  const PLAYER_COLORS = {
    RED:    { name: 'RED',    label: 'Red',    color: '#E53935', light: '#FFCDD2', dark: '#B71C1C', seatIndex: 0 },
    BLUE:   { name: 'BLUE',   label: 'Blue',   color: '#1E88E5', light: '#BBDEFB', dark: '#0D47A1', seatIndex: 1 },
    YELLOW: { name: 'YELLOW', label: 'Yellow', color: '#F5B400', light: '#FFF9C4', dark: '#F57F17', seatIndex: 2 },
    PURPLE: { name: 'PURPLE', label: 'Purple', color: '#8E24AA', light: '#E1BEE7', dark: '#4A148C', seatIndex: 3 },
    GREEN:  { name: 'GREEN',  label: 'Green',  color: '#2E9E49', light: '#C8E6C9', dark: '#1B5E20', seatIndex: 4 },
    ORANGE: { name: 'ORANGE', label: 'Orange', color: '#F57C00', light: '#FFE0B2', dark: '#E65100', seatIndex: 5 }
  };

  const BOARD_PALETTES = {
    bg_forest:      { frame: '#13421C', trim: '#D4A738', cell: '#EAF7E8', border: '#0D2912', glow: '#A5D6A7', tray: '#F7FFF6' },
    board_jungle:   { frame: '#1D4F25', trim: '#9CCC65', cell: '#F1F8EC', border: '#142A18', glow: '#69F0AE', tray: '#FCFFF9' },
    bg_palace:      { frame: '#5E1228', trim: '#FFD54F', cell: '#FFF5F7', border: '#2E0713', glow: '#FFE082', tray: '#FFFBFD' },
    board_ocean:    { frame: '#0E4D64', trim: '#64FFDA', cell: '#E8FAFD', border: '#072B38', glow: '#64FFDA', tray: '#F4FEFF' },
    board_sunset:   { frame: '#7D3014', trim: '#FFCA28', cell: '#FFF6EB', border: '#3E1405', glow: '#FFAB40', tray: '#FFFCF6' },
    bg_winter:      { frame: '#163D5C', trim: '#B2EBF2', cell: '#E1F3FA', border: '#0B253A', glow: '#80DEEA', tray: '#F2FAFE' },
    bg_galaxy:      { frame: '#2B1C63', trim: '#80D8FF', cell: '#1E1847', border: '#64B5F6', glow: '#B388FF', tray: '#ECE8FA' },
    board_galaxy:   { frame: '#1C173A', trim: '#7C4DFF', cell: '#282452', border: '#4FC3F7', glow: '#80D8FF', tray: '#EEEBFA' },
    board_ice:      { frame: '#1B4F72', trim: '#80DEEA', cell: '#EAF7FC', border: '#154360', glow: '#84FFFF', tray: '#F5FCFF' },
    bg_candy:       { frame: '#6E1E5E', trim: '#FFB2FF', cell: '#FFF0FA', border: '#3D0C33', glow: '#FF80AB', tray: '#FFF9FD' },
    board_sakura:   { frame: '#63213E', trim: '#FF9EBB', cell: '#FFF4F7', border: '#381022', glow: '#FF80AB', tray: '#FFFAFC' },
    board_candy:    { frame: '#7B245D', trim: '#FF80AB', cell: '#FFF3F7', border: '#4A153B', glow: '#FFD180', tray: '#FFFAFC' },
    board_obsidian: { frame: '#161B24', trim: '#00E5FF', cell: '#222938', border: '#00E5FF', glow: '#18FFFF', tray: '#E5F8FC' },
    board_jade:     { frame: '#145A4A', trim: '#FFD54F', cell: '#EEFAF6', border: '#0B3329', glow: '#64FFDA', tray: '#F7FFFC' },
    board_gold:     { frame: '#7A5612', trim: '#FFE082', cell: '#FFFBF0', border: '#3E2707', glow: '#FFD54F', tray: '#FFFDF7' },
    board_classic:  { frame: '#5D3415', trim: '#D4A738', cell: '#FFFDF5', border: '#23160C', glow: '#FFD54F', tray: '#FDFBF4' }
  };

  const BG_PALETTES = {
    bg_palace:   { grad: ['#5A1326', '#360916', '#1B040B'], glow: 'rgba(255,213,79,0.27)',  spark: '#FFD54F' },
    bg_galaxy:   { grad: ['#1F184D', '#110C30', '#07051A'], glow: 'rgba(124,77,255,0.29)',  spark: '#80D8FF' },
    bg_winter:   { grad: ['#134A70', '#0B2F4A', '#051A2B'], glow: 'rgba(128,222,234,0.27)', spark: '#B2EBF2' },
    bg_candy:    { grad: ['#631F5B', '#3F113D', '#210722'], glow: 'rgba(255,128,171,0.27)', spark: '#FFB2FF' },
    bg_gold:     { grad: ['#42310A', '#291D05', '#160F02'], glow: 'rgba(255,213,79,0.27)',  spark: '#FFE082' },
    bg_jungle:   { grad: ['#165926', '#0D3B18', '#051F0B'], glow: 'rgba(220,231,117,0.24)', spark: '#A5D6A7' },
    bg_ocean:    { grad: ['#0C5266', '#073442', '#031A22'], glow: 'rgba(100,255,218,0.26)', spark: '#80DEEA' },
    bg_sunset:   { grad: ['#6B2810', '#421707', '#210903'], glow: 'rgba(255,202,40,0.27)',  spark: '#FFAB40' },
    bg_sakura:   { grad: ['#5E1D3B', '#3B1024', '#1D0611'], glow: 'rgba(255,158,187,0.27)', spark: '#FFC1E3' },
    bg_obsidian: { grad: ['#182233', '#0E1420', '#06090F'], glow: 'rgba(0,229,255,0.26)',   spark: '#18FFFF' },
    bg_jade:     { grad: ['#0F4C3F', '#093027', '#041A15'], glow: 'rgba(255,229,127,0.25)', spark: '#64FFDA' },
    bg_forest:   { grad: ['#124B20', '#0B3415', '#051D0A'], glow: 'rgba(255,213,79,0.22)',  spark: '#A5D6A7' }
  };

  const EFFECT_PALETTES = {
    effect_stars:      { primary: '#FFEB3B', secondary: '#FFB300', spark: '#FFF9C4' },
    effect_emerald:    { primary: '#00E676', secondary: '#1DE9B6', spark: '#B9F6CA' },
    effect_crystal:    { primary: '#00E5FF', secondary: '#80D8FF', spark: '#E0F7FA' },
    effect_lightning:  { primary: '#2979FF', secondary: '#00E5FF', spark: '#FFF59D' },
    effect_fire:       { primary: '#FF5722', secondary: '#FFB300', spark: '#FFE082' },
    effect_sakura:     { primary: '#FF4081', secondary: '#FF80AB', spark: '#FFF0F5' },
    effect_galaxy:     { primary: '#7C4DFF', secondary: '#40C4FF', spark: '#E0F7FA' },
    effect_royal_glow: { primary: '#FFD54F', secondary: '#00E676', spark: '#FFFFFF' },
    effect_rainbow:    { primary: '#E040FB', secondary: '#00E5FF', spark: '#FFEB3B' },
    effect_gold_trail: { primary: '#FFD54F', secondary: '#D4A738', spark: '#FFFFFF' }
  };

  const DICE_SKINS = {
    dice_classic:  { bg: '#FFFDF6', pip: '#1F1B18', rim: '#C8B07B' },
    dice_emerald:  { bg: '#145224', pip: '#FFE082', rim: '#D4A738' },
    dice_gold:     { bg: '#FFDF7E', pip: '#5D3A08', rim: '#D49B1A' },
    dice_ruby:     { bg: '#6A1026', pip: '#FFE082', rim: '#FF80AB' },
    dice_wooden:   { bg: '#6B3C1B', pip: '#FFF3E0', rim: '#D4A738' },
    dice_crystal:  { bg: '#D9F7FF', pip: '#0D47A1', rim: '#4DD0E1' },
    dice_obsidian: { bg: '#141923', pip: '#00E5FF', rim: '#18FFFF' },
    dice_galaxy:   { bg: '#1C1647', pip: '#80D8FF', rim: '#7C4DFF' },
    dice_sakura:   { bg: '#FFE4EC', pip: '#6A1038', rim: '#F48FB1' },
    dice_imperial: { bg: '#2B1C08', pip: '#FFE082', rim: '#FFD54F' }
  };

  const UI_THEMES = {
    palace: {
      panelDark: '#280710', surfaceCard: '#3E0E1D', surfaceSelected: '#6B1832',
      crestTop: '#751D2B', crestBottom: '#3A0912', accentBright: '#FFE082',
      accentMuted: '#D4A738', accentRim: '#FFD54F', accentDarkRim: '#8C6214',
      mutedText: '#F3C6D3', primaryTop: '#FFF0A6', primaryBottom: '#D99B1E',
      primaryText: '#3E0916', primaryBorder: '#FFF8E1', secondaryTop: '#8F2242',
      secondaryBottom: '#561025', secondaryText: '#FFF8E1', resumeBg: '#B71C44',
      hud: ['#8E244D', '#B71C44', '#6A1B4D'], dock: ['#9C274E', '#7B1F3A', '#631838', '#D84315']
    },
    galaxy: {
      panelDark: '#0E0A26', surfaceCard: '#1D174A', surfaceSelected: '#352878',
      crestTop: '#322370', crestBottom: '#150E38', accentBright: '#80D8FF',
      accentMuted: '#7C4DFF', accentRim: '#40C4FF', accentDarkRim: '#5E35B1',
      mutedText: '#C5CAE9', primaryTop: '#80F8FF', primaryBottom: '#0091EA',
      primaryText: '#071330', primaryBorder: '#E0F7FA', secondaryTop: '#4527A0',
      secondaryBottom: '#23135E', secondaryText: '#E8EAF6', resumeBg: '#6200EA',
      hud: ['#3949AB', '#7B1FA2', '#0288D1'], dock: ['#6A1B9A', '#3949AB', '#00838F', '#C2185B']
    },
    winter: {
      panelDark: '#092236', surfaceCard: '#123C5C', surfaceSelected: '#1E5D8C',
      crestTop: '#1F5982', crestBottom: '#0C2D45', accentBright: '#84FFFF',
      accentMuted: '#4DD0E1', accentRim: '#80DEEA', accentDarkRim: '#297999',
      mutedText: '#B2EBF2', primaryTop: '#E0F7FA', primaryBottom: '#26C6DA',
      primaryText: '#042638', primaryBorder: '#FFFFFF', secondaryTop: '#1F6694',
      secondaryBottom: '#0F3D5C', secondaryText: '#E0F7FA', resumeBg: '#00838F',
      hud: ['#0277BD', '#00838F', '#1565C0'], dock: ['#0288D1', '#0097A7', '#1976D2', '#26A69A']
    },
    candy: {
      panelDark: '#2B0A2B', surfaceCard: '#4F174B', surfaceSelected: '#7A246E',
      crestTop: '#85286B', crestBottom: '#421036', accentBright: '#FFD180',
      accentMuted: '#FF80AB', accentRim: '#FF9EBB', accentDarkRim: '#A64174',
      mutedText: '#F8BBD0', primaryTop: '#FFD8EC', primaryBottom: '#FF5C9E',
      primaryText: '#3A0627', primaryBorder: '#FFF3F8', secondaryTop: '#9C2E7C',
      secondaryBottom: '#5C144A', secondaryText: '#FFF3F8', resumeBg: '#D81B60',
      hud: ['#C2185B', '#8E24AA', '#E91E63'], dock: ['#AB47BC', '#EC407A', '#7E57C2', '#FF7043']
    },
    gold: {
      panelDark: '#211604', surfaceCard: '#3B2809', surfaceSelected: '#5E410F',
      crestTop: '#785113', crestBottom: '#3B2506', accentBright: '#FFF099',
      accentMuted: '#D4A738', accentRim: '#FFD54F', accentDarkRim: '#8C6214',
      mutedText: '#FFE0B2', primaryTop: '#FFF59D', primaryBottom: '#FFB300',
      primaryText: '#3B2102', primaryBorder: '#FFFDE7', secondaryTop: '#7D5817',
      secondaryBottom: '#4A3109', secondaryText: '#FFF8E1', resumeBg: '#B27B16',
      hud: ['#9A6D14', '#B8860B', '#78520D'], dock: ['#B58017', '#8D6212', '#9E7018', '#D86C17']
    },
    jungle: {
      panelDark: '#07250D', surfaceCard: '#10451B', surfaceSelected: '#1D6B2C',
      crestTop: '#28692B', crestBottom: '#123815', accentBright: '#DCE775',
      accentMuted: '#9CCC65', accentRim: '#AED581', accentDarkRim: '#558B2F',
      mutedText: '#C8E6C9', primaryTop: '#E6EE9C', primaryBottom: '#9CCC65',
      primaryText: '#132E08', primaryBorder: '#F9FBE7', secondaryTop: '#2E7D32',
      secondaryBottom: '#164A1D', secondaryText: '#F1F8E9', resumeBg: '#00897B',
      hud: ['#2E7D32', '#558B2F', '#00796B'], dock: ['#33691E', '#2E7D32', '#00796B', '#9E9D24']
    },
    ocean: {
      panelDark: '#04222B', surfaceCard: '#093B4A', surfaceSelected: '#115B70',
      crestTop: '#14677D', crestBottom: '#08313D', accentBright: '#64FFDA',
      accentMuted: '#26A69A', accentRim: '#4DD0E1', accentDarkRim: '#00838F',
      mutedText: '#B2DFDB', primaryTop: '#A7FFEB', primaryBottom: '#00BFA5',
      primaryText: '#03232A', primaryBorder: '#E0F2F1', secondaryTop: '#00838F',
      secondaryBottom: '#004D56', secondaryText: '#E0F7FA', resumeBg: '#00897B',
      hud: ['#00838F', '#0277BD', '#00695C'], dock: ['#00838F', '#00695C', '#0277BD', '#26A69A']
    },
    sunset: {
      panelDark: '#2B1006', surfaceCard: '#4A1E0C', surfaceSelected: '#733216',
      crestTop: '#8C3E18', crestBottom: '#421A08', accentBright: '#FFD54F',
      accentMuted: '#FF8A65', accentRim: '#FFB300', accentDarkRim: '#BF360C',
      mutedText: '#FFCCBC', primaryTop: '#FFE082', primaryBottom: '#FF7043',
      primaryText: '#2B0D03', primaryBorder: '#FFF8E1', secondaryTop: '#BF360C',
      secondaryBottom: '#6D1E06', secondaryText: '#FFF3E0', resumeBg: '#E64A19',
      hud: ['#D84315', '#EF6C00', '#AD1457'], dock: ['#D84315', '#EF6C00', '#8E24AA', '#F9A825']
    },
    sakura: {
      panelDark: '#260C1C', surfaceCard: '#421631', surfaceSelected: '#69234D',
      crestTop: '#7A2B5B', crestBottom: '#3A122A', accentBright: '#FFB2C9',
      accentMuted: '#F48FB1', accentRim: '#FF80AB', accentDarkRim: '#880E4F',
      mutedText: '#FCE4EC', primaryTop: '#FFDCE8', primaryBottom: '#EC407A',
      primaryText: '#36051E', primaryBorder: '#FFF5F8', secondaryTop: '#AD1457',
      secondaryBottom: '#6A0A35', secondaryText: '#FFF0F5', resumeBg: '#C2185B',
      hud: ['#AD1457', '#D81B60', '#6A1B9A'], dock: ['#C2185B', '#8E24AA', '#D81B60', '#EF6C00']
    },
    obsidian: {
      panelDark: '#0A0D14', surfaceCard: '#141B29', surfaceSelected: '#202B40',
      crestTop: '#26334D', crestBottom: '#0E131E', accentBright: '#18FFFF',
      accentMuted: '#00B8D4', accentRim: '#00E5FF', accentDarkRim: '#006064',
      mutedText: '#B0BEC5', primaryTop: '#84FFFF', primaryBottom: '#00B8D4',
      primaryText: '#05131A', primaryBorder: '#E0F7FA', secondaryTop: '#263238',
      secondaryBottom: '#11171A', secondaryText: '#80DEEA', resumeBg: '#00ACC1',
      hud: ['#00838F', '#37474F', '#0277BD'], dock: ['#00838F', '#283593', '#37474F', '#D81B60']
    },
    jade: {
      panelDark: '#06211B', surfaceCard: '#0D3B31', surfaceSelected: '#165C4D',
      crestTop: '#1D6B5A', crestBottom: '#0A2E26', accentBright: '#FFE57F',
      accentMuted: '#4DB6AC', accentRim: '#FFD54F', accentDarkRim: '#00695C',
      mutedText: '#B2DFDB', primaryTop: '#FFF3A8', primaryBottom: '#D4A738',
      primaryText: '#06261E', primaryBorder: '#FFFDE7', secondaryTop: '#00796B',
      secondaryBottom: '#004D40', secondaryText: '#E0F2F1', resumeBg: '#00897B',
      hud: ['#00796B', '#2E7D32', '#00695C'], dock: ['#00796B', '#004D40', '#2E7D32', '#B27B16']
    },
    forest: {
      panelDark: '#06230D', surfaceCard: '#0C3616', surfaceSelected: '#144D22',
      crestTop: '#7A411B', crestBottom: '#331808', accentBright: '#FFE082',
      accentMuted: '#D4A738', accentRim: '#D4A738', accentDarkRim: '#8C6214',
      mutedText: '#B9DFC0', primaryTop: '#FFE082', primaryBottom: '#D4A738',
      primaryText: '#331808', primaryBorder: '#FFFDF6', secondaryTop: '#288440',
      secondaryBottom: '#144D22', secondaryText: '#FAF3E0', resumeBg: '#00897B',
      hud: ['#1E6E30', '#7A411B', '#144D22'], dock: ['#7A411B', '#1E6E30', '#0D5C54', '#B27B16']
    }
  };

  const SHOP_CATALOG = [
    // 16 Unified Boards
    { id: 'bg_winter',      name: 'Winter Frost',   type: 'BOARD', price: 0,    desc: 'Arctic twilight backdrop with crystalline glacier board' },
    { id: 'board_classic',  name: 'Classic Wood',   type: 'BOARD', price: 300,  desc: 'Timeless walnut frame with emerald forest backdrop' },
    { id: 'bg_forest',      name: 'Emerald Forest', type: 'BOARD', price: 350,  desc: 'Deep royal forest felt board and mossy woodland glow' },
    { id: 'board_jungle',   name: 'Jungle Emerald', type: 'BOARD', price: 500,  desc: 'Lush canopy board with bright lime-leaf surroundings' },
    { id: 'bg_palace',      name: 'Royal Palace',   type: 'BOARD', price: 500,  desc: 'Imperial burgundy velvet board with gilded palace backdrop' },
    { id: 'board_ocean',    name: 'Sapphire Ocean', type: 'BOARD', price: 600,  desc: 'Deep marine slate frame with aqua pearl tracks & sea backdrop' },
    { id: 'board_sunset',   name: 'Sunset Canyon',  type: 'BOARD', price: 650,  desc: 'Warm amber mahogany board with glowing dusk horizon' },
    { id: 'bg_galaxy',      name: 'Nebula Galaxy',  type: 'BOARD', price: 750,  desc: 'Midnight cosmic aurora backdrop with starlight tiles' },
    { id: 'board_galaxy',   name: 'Galaxy Night',   type: 'BOARD', price: 800,  desc: 'Deep cosmic slate board with glowing neon cyan trim' },
    { id: 'board_ice',      name: 'Ice Kingdom',    type: 'BOARD', price: 800,  desc: 'Frosted ice-blue tracks and diamond crystal trims' },
    { id: 'bg_candy',       name: 'Candy World',    type: 'BOARD', price: 900,  desc: 'Warm berry twilight backdrop and sugar-cream board' },
    { id: 'board_sakura',   name: 'Sakura Blossom', type: 'BOARD', price: 950,  desc: 'Cherry blossom rosewood board with twilight petal sky' },
    { id: 'board_candy',    name: 'Candy Royale',   type: 'BOARD', price: 1000, desc: 'Sweet pastel surfaces and frosted sugar-plum tiles' },
    { id: 'board_obsidian', name: 'Obsidian Neon',  type: 'BOARD', price: 1050, desc: 'Matte charcoal stone board with electric cyan glow' },
    { id: 'board_jade',     name: 'Imperial Jade',  type: 'BOARD', price: 1150, desc: 'Carved celadon jade frame with antique bronze inlays' },
    { id: 'board_gold',     name: 'Royal Gold',     type: 'BOARD', price: 1200, desc: 'Luxury metallic gold frame and ivory marble backdrop' },

    // 10 Token Styles
    { id: 'token_classic',  name: 'Classic Glossy', type: 'TOKEN', price: 0,    desc: 'Smooth high-gloss 3D pawn with ivory ring' },
    { id: 'token_gold',     name: 'Golden',         type: 'TOKEN', price: 500,  desc: '24K metallic gold bezel and radiant star crest' },
    { id: 'token_neon',     name: 'Neon Pulse',     type: 'TOKEN', price: 550,  desc: 'Electric cyan halo rim with bright cyber core ring' },
    { id: 'token_wooden',   name: 'Wooden',         type: 'TOKEN', price: 650,  desc: 'Carved walnut wood ring and antique brass core' },
    { id: 'token_pearl',    name: 'Pearl Marble',   type: 'TOKEN', price: 700,  desc: 'Iridescent pearl bezel with twin polished bands' },
    { id: 'token_crystal',  name: 'Crystal',        type: 'TOKEN', price: 750,  desc: 'Faceted prism diamond core with ice sheen' },
    { id: 'token_shield',   name: 'Knight Shield',  type: 'TOKEN', price: 850,  desc: 'Forged silver rim with royal heraldic shield crest' },
    { id: 'token_flame',    name: 'Ember Crest',    type: 'TOKEN', price: 950,  desc: 'Burnished bronze rim with radiant solar diamond' },
    { id: 'token_royal',    name: 'Royal',          type: 'TOKEN', price: 1100, desc: 'Crowned sovereign crest with gilded halo' },
    { id: 'token_dragon',   name: 'Sovereign Gem',  type: 'TOKEN', price: 1300, desc: 'Gilded hex-cut jewel crest for grandmasters' },

    // 10 Dice Skins
    { id: 'dice_classic',   name: 'Classic White',  type: 'DICE',  price: 0,    desc: 'Polished ivory cube with crisp dark pips' },
    { id: 'dice_emerald',   name: 'Emerald Felt',   type: 'DICE',  price: 400,  desc: 'Deep forest emerald die with gleaming gold pips' },
    { id: 'dice_gold',      name: 'Gold Dice',      type: 'DICE',  price: 450,  desc: 'Brushed metallic gold die with bronze pips' },
    { id: 'dice_ruby',      name: 'Crimson Ruby',   type: 'DICE',  price: 550,  desc: 'Royal velvet burgundy die with warm gold pips' },
    { id: 'dice_wooden',    name: 'Wooden Dice',    type: 'DICE',  price: 600,  desc: 'Handcrafted rich walnut die with cream pips' },
    { id: 'dice_crystal',   name: 'Crystal Dice',   type: 'DICE',  price: 700,  desc: 'Translucent glacier blue die with deep pips' },
    { id: 'dice_obsidian',  name: 'Obsidian Neon',  type: 'DICE',  price: 800,  desc: 'Midnight onyx cube with glowing cyan neon pips' },
    { id: 'dice_galaxy',    name: 'Galaxy Dice',    type: 'DICE',  price: 850,  desc: 'Cosmic indigo cube with glowing starlight pips' },
    { id: 'dice_sakura',    name: 'Blossom Pearl',  type: 'DICE',  price: 950,  desc: 'Soft sakura rose cube with deep plum pips' },
    { id: 'dice_imperial',  name: 'Imperial Crown', type: 'DICE',  price: 1150, desc: 'Dark bronze die inlaid with 24K radiant pips' },

    // 10 Effects
    { id: 'effect_gold_trail', name: 'Golden Trail',   type: 'EFFECT', price: 0,    desc: 'Classic gold ring shimmer on captures & boosts' },
    { id: 'effect_stars',      name: 'Star Particles', type: 'EFFECT', price: 450,  desc: 'Golden star bursts around legal & captured tokens' },
    { id: 'effect_emerald',    name: 'Emerald Surge',  type: 'EFFECT', price: 550,  desc: 'Vibrant emerald & mint energy rings on every strike' },
    { id: 'effect_crystal',    name: 'Crystal Sparkle',type: 'EFFECT', price: 700,  desc: 'Cyan diamond shards on captures & unlocks' },
    { id: 'effect_lightning',  name: 'Thunder Bolt',   type: 'EFFECT', price: 750,  desc: 'High-voltage electric azure shockwave on impacts' },
    { id: 'effect_fire',       name: 'Fire Effect',    type: 'EFFECT', price: 850,  desc: 'Blazing amber ember burst on impacts' },
    { id: 'effect_sakura',     name: 'Blossom Petals', type: 'EFFECT', price: 900,  desc: 'Rosy cherry-blossom rings & warm pearl sparks' },
    { id: 'effect_galaxy',     name: 'Cosmic Nova',    type: 'EFFECT', price: 950,  desc: 'Deep nebula violet & starlight cyan shockwave' },
    { id: 'effect_royal_glow', name: 'Royal Glow',     type: 'EFFECT', price: 1100, desc: 'Imperial emerald & gold sovereign aura' },
    { id: 'effect_rainbow',    name: 'Prism Crown',    type: 'EFFECT', price: 1250, desc: 'Radiant magenta, aqua & gold prism burst' }
  ];

  function pairedBackgroundForBoard(boardId) {
    switch (boardId) {
      case 'bg_forest': return 'bg_forest';
      case 'bg_palace': return 'bg_palace';
      case 'bg_winter':
      case 'board_ice': return 'bg_winter';
      case 'bg_galaxy':
      case 'board_galaxy': return 'bg_galaxy';
      case 'bg_candy':
      case 'board_candy': return 'bg_candy';
      case 'board_jungle': return 'bg_jungle';
      case 'board_gold': return 'bg_gold';
      case 'board_ocean': return 'bg_ocean';
      case 'board_sunset': return 'bg_sunset';
      case 'board_sakura': return 'bg_sakura';
      case 'board_obsidian': return 'bg_obsidian';
      case 'board_jade': return 'bg_jade';
      default: return 'bg_forest';
    }
  }

  function resolveThemeKey(boardId, bgId) {
    const k = (boardId && boardId !== 'bg_winter' && boardId !== 'board_classic')
      ? boardId
      : (bgId && bgId !== 'bg_winter' ? bgId : 'bg_winter');
    switch (k) {
      case 'bg_palace': return 'palace';
      case 'bg_galaxy':
      case 'board_galaxy': return 'galaxy';
      case 'bg_winter':
      case 'board_ice': return 'winter';
      case 'bg_candy':
      case 'board_candy': return 'candy';
      case 'board_gold':
      case 'bg_gold': return 'gold';
      case 'board_jungle':
      case 'bg_jungle': return 'jungle';
      case 'board_ocean':
      case 'bg_ocean': return 'ocean';
      case 'board_sunset':
      case 'bg_sunset': return 'sunset';
      case 'board_sakura':
      case 'bg_sakura': return 'sakura';
      case 'board_obsidian':
      case 'bg_obsidian': return 'obsidian';
      case 'board_jade':
      case 'bg_jade': return 'jade';
      default: return 'forest';
    }
  }

  function getUiThemePalette(prefs) {
    const boardId = (prefs && prefs.boardThemeId) || 'bg_winter';
    const bgId = (prefs && prefs.backgroundThemeId) || pairedBackgroundForBoard(boardId);
    const key = resolveThemeKey(boardId, bgId);
    const resolvedBgId = pairedBackgroundForBoard(boardId);
    const bg = BG_PALETTES[resolvedBgId] || BG_PALETTES.bg_winter;
    const ui = UI_THEMES[key] || UI_THEMES.winter;
    return { key, bg, ui };
  }

  function applyThemeToDocument(prefs) {
    const { bg, ui } = getUiThemePalette(prefs);
    const root = document.documentElement.style;
    root.setProperty('--bg-top', bg.grad[0]);
    root.setProperty('--bg-mid', bg.grad[1]);
    root.setProperty('--bg-bottom', bg.grad[2]);
    root.setProperty('--radial-glow', bg.glow);
    root.setProperty('--accent-spark', bg.spark);

    root.setProperty('--panel-dark', ui.panelDark);
    root.setProperty('--surface-card', ui.surfaceCard);
    root.setProperty('--surface-selected', ui.surfaceSelected);
    root.setProperty('--crest-top', ui.crestTop);
    root.setProperty('--crest-bottom', ui.crestBottom);
    root.setProperty('--accent-bright', ui.accentBright);
    root.setProperty('--accent-muted', ui.accentMuted);
    root.setProperty('--accent-rim', ui.accentRim);
    root.setProperty('--accent-dark-rim', ui.accentDarkRim);
    root.setProperty('--muted-text', ui.mutedText);
    root.setProperty('--btn-primary-top', ui.primaryTop);
    root.setProperty('--btn-primary-bottom', ui.primaryBottom);
    root.setProperty('--btn-primary-text', ui.primaryText);
    root.setProperty('--btn-primary-border', ui.primaryBorder);
    root.setProperty('--btn-secondary-top', ui.secondaryTop);
    root.setProperty('--btn-secondary-bottom', ui.secondaryBottom);
    root.setProperty('--btn-secondary-text', ui.secondaryText);
    root.setProperty('--resume-bg', ui.resumeBg);

    ui.hud.forEach((c, i) => root.setProperty('--hud-' + i, c));
    ui.dock.forEach((c, i) => root.setProperty('--dock-' + i, c));
  }

  Ludo.Themes = {
    PLAYER_COLORS,
    BOARD_PALETTES,
    BG_PALETTES,
    EFFECT_PALETTES,
    DICE_SKINS,
    UI_THEMES,
    SHOP_CATALOG,
    defaultIdFor: function (type) {
      switch (type) {
        case 'BOARD': return 'bg_winter';
        case 'TOKEN': return 'token_classic';
        case 'DICE': return 'dice_classic';
        case 'EFFECT': return 'effect_gold_trail';
        default: return 'bg_winter';
      }
    },
    pairedBackgroundForBoard,
    getUiThemePalette,
    getBoardPalette: function (id) { return BOARD_PALETTES[id] || BOARD_PALETTES.bg_winter; },
    getBgPalette: function (id) { return BG_PALETTES[id] || BG_PALETTES.bg_winter; },
    getEffectPalette: function (id) { return EFFECT_PALETTES[id] || EFFECT_PALETTES.effect_gold_trail; },
    getDiceSkin: function (id) { return DICE_SKINS[id] || DICE_SKINS.dice_classic; },
    applyThemeToDocument
  };
})(window);

// ==================== geometry.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  const SQRT3 = Math.sqrt(3.0);
  const HOME_COLUMN_START = 100;
  const HOME_COLUMN_LENGTH = 5;
  const FINISHED_POS = 999;

  // ==================== 4-PLAYER SQUARE GEOMETRY ====================
  const SQUARE_TRACK_SIZE = 52;
  const SQUARE_STEPS_PER_QUAD = 13;
  const SQUARE_MAX_MAIN_DIST = 50;
  const SQUARE_ORDERED_COLORS = ['RED', 'GREEN', 'YELLOW', 'BLUE'];
  const SQUARE_START_SQUARES = new Set([0, 13, 26, 39]);
  const SQUARE_STAR_SQUARES = new Set([8, 21, 34, 47]);
  const SQUARE_SAFE_SQUARES = new Set([0, 8, 13, 21, 26, 34, 39, 47]);

  const SQUARE_GRID_CELLS = [
    [1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0],
    [8,1],[8,2],[8,3],[8,4],[8,5],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[14,7],[14,8],
    [13,8],[12,8],[11,8],[10,8],[9,8],[8,9],[8,10],[8,11],[8,12],[8,13],[8,14],[7,14],[6,14],
    [6,13],[6,12],[6,11],[6,10],[6,9],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8],[0,7],[0,6]
  ];

  const SquareGeometry = {
    TRACK_SIZE: SQUARE_TRACK_SIZE,
    MAX_MAIN_TRACK_DISTANCE: SQUARE_MAX_MAIN_DIST,
    HOME_COLUMN_START,
    HOME_COLUMN_LENGTH,
    FINISHED_POS,
    orderedColors: SQUARE_ORDERED_COLORS,
    seatOrder: function (color) {
      const idx = SQUARE_ORDERED_COLORS.indexOf(color);
      return idx >= 0 ? idx : 0;
    },
    getStartTrackIndex: function (color) {
      return this.seatOrder(color) * SQUARE_STEPS_PER_QUAD;
    },
    isSafeSquare: function (pos) { return SQUARE_SAFE_SQUARES.has(pos); },
    isStarSquare: function (pos) { return SQUARE_STAR_SQUARES.has(pos); },
    trackIndexToGridCell: function (idx) {
      const norm = ((idx % SQUARE_TRACK_SIZE) + SQUARE_TRACK_SIZE) % SQUARE_TRACK_SIZE;
      const cell = SQUARE_GRID_CELLS[norm];
      return { col: cell[0], row: cell[1] };
    },
    homeColumnCell: function (color, homeStep) {
      const step = Math.max(0, Math.min(HOME_COLUMN_LENGTH - 1, homeStep));
      switch (color) {
        case 'RED': return { col: 1 + step, row: 7 };
        case 'GREEN': return { col: 7, row: 1 + step };
        case 'YELLOW': return { col: 13 - step, row: 7 };
        case 'BLUE': return { col: 7, row: 13 - step };
        default: return { col: 1 + step, row: 7 };
      }
    },
    canLeaveYard: function (dice, mode) {
      return mode === 'OPEN_START' ? (dice === 1 || dice === 6) : dice === 6;
    },
    calculateNextPosition: function (color, currentPos, dice, exactFinish, canEnterHomeColumn) {
      if (exactFinish === undefined) exactFinish = true;
      if (canEnterHomeColumn === undefined) canEnterHomeColumn = true;
      if (currentPos === FINISHED_POS) return FINISHED_POS;
      if (currentPos === -1) return this.getStartTrackIndex(color);

      if (currentPos >= HOME_COLUMN_START && currentPos < HOME_COLUMN_START + HOME_COLUMN_LENGTH) {
        const curStep = currentPos - HOME_COLUMN_START;
        const newStep = curStep + dice;
        if (newStep === HOME_COLUMN_LENGTH) return FINISHED_POS;
        if (newStep < HOME_COLUMN_LENGTH) return HOME_COLUMN_START + newStep;
        return !exactFinish ? FINISHED_POS : currentPos;
      }

      const startIndex = this.getStartTrackIndex(color);
      const dist = currentPos >= startIndex
        ? currentPos - startIndex
        : SQUARE_TRACK_SIZE - startIndex + currentPos;
      const newDist = dist + dice;
      if (newDist <= SQUARE_MAX_MAIN_DIST) {
        return (startIndex + newDist) % SQUARE_TRACK_SIZE;
      }
      if (!canEnterHomeColumn) {
        return (currentPos + dice) % SQUARE_TRACK_SIZE;
      }
      const homeStep = newDist - (SQUARE_MAX_MAIN_DIST + 1);
      if (homeStep === HOME_COLUMN_LENGTH) return FINISHED_POS;
      if (homeStep >= 0 && homeStep < HOME_COLUMN_LENGTH) return HOME_COLUMN_START + homeStep;
      return !exactFinish ? FINISHED_POS : currentPos;
    },
    getStepPositions: function (color, fromPos, dice, exactFinish, canEnterHomeColumn) {
      if (fromPos === -1) return [this.getStartTrackIndex(color)];
      const target = this.calculateNextPosition(color, fromPos, dice, exactFinish, canEnterHomeColumn);
      if (target === fromPos) return [];
      const steps = [];
      let curr = fromPos;
      for (let i = 1; i <= dice; i++) {
        const next = this.calculateNextPosition(color, curr, 1, false, canEnterHomeColumn);
        steps.push(next);
        curr = next;
        if (curr === FINISHED_POS) break;
      }
      return steps;
    },
    createMetrics: function (w, h) {
      const boardSize = Math.min(w, h) * 0.945;
      const left = (w - boardSize) / 2;
      const top = (h - boardSize) / 2;
      return {
        canvasWidth: w,
        canvasHeight: h,
        boardSize,
        left,
        top,
        cellSize: boardSize / 15,
        center: { x: w / 2, y: h / 2 }
      };
    },
    getGridCellTopLeft: function (m, col, row) {
      return { x: m.left + col * m.cellSize, y: m.top + row * m.cellSize };
    },
    getGridCellCenter: function (m, col, row) {
      return { x: m.left + (col + 0.5) * m.cellSize, y: m.top + (row + 0.5) * m.cellSize };
    },
    getYardTopLeft: function (m, color) {
      switch (color) {
        case 'RED': return this.getGridCellTopLeft(m, 0, 0);
        case 'GREEN': return this.getGridCellTopLeft(m, 9, 0);
        case 'YELLOW': return this.getGridCellTopLeft(m, 9, 9);
        case 'BLUE': return this.getGridCellTopLeft(m, 0, 9);
        default: return this.getGridCellTopLeft(m, 0, 0);
      }
    },
    getYardSlotCenter: function (m, color, slotIndex) {
      const tl = this.getYardTopLeft(m, color);
      const yardSize = m.cellSize * 6;
      const dx = (slotIndex % 2 === 0) ? 0.285 : 0.715;
      const dy = (slotIndex < 2) ? 0.285 : 0.715;
      return { x: tl.x + yardSize * dx, y: tl.y + yardSize * dy };
    },
    getYardDiceCenter: function (m, color) {
      const tl = this.getYardTopLeft(m, color);
      const yardSize = m.cellSize * 6;
      return { x: tl.x + yardSize * 0.5, y: tl.y + yardSize * 0.5 };
    },
    getYardDiceSize: function (m) {
      return m.cellSize * 1.42;
    },
    getCenterTriangle: function (m, color) {
      const cL = m.left + 6 * m.cellSize;
      const cT = m.top + 6 * m.cellSize;
      const cR = m.left + 9 * m.cellSize;
      const cB = m.top + 9 * m.cellSize;
      switch (color) {
        case 'RED': return [m.center, { x: cL, y: cT }, { x: cL, y: cB }];
        case 'GREEN': return [m.center, { x: cL, y: cT }, { x: cR, y: cT }];
        case 'YELLOW': return [m.center, { x: cR, y: cT }, { x: cR, y: cB }];
        case 'BLUE': return [m.center, { x: cL, y: cB }, { x: cR, y: cB }];
        default: return [m.center, { x: cL, y: cT }, { x: cL, y: cB }];
      }
    },
    getTokenCenter: function (m, token) {
      if (token.position === -1) {
        return this.getYardSlotCenter(m, token.playerColor, token.tokenIndex % 4);
      }
      if (token.position === FINISHED_POS) {
        const off = m.cellSize * 0.92;
        const lat = ((token.tokenIndex % 4) - 1.5) * (m.cellSize * 0.32);
        switch (token.playerColor) {
          case 'RED': return { x: m.center.x - off, y: m.center.y + lat };
          case 'GREEN': return { x: m.center.x + lat, y: m.center.y - off };
          case 'YELLOW': return { x: m.center.x + off, y: m.center.y + lat };
          case 'BLUE': return { x: m.center.x + lat, y: m.center.y + off };
          default: return { x: m.center.x - off, y: m.center.y + lat };
        }
      }
      if (token.position >= HOME_COLUMN_START) {
        const step = Math.max(0, Math.min(HOME_COLUMN_LENGTH - 1, token.position - HOME_COLUMN_START));
        const c = this.homeColumnCell(token.playerColor, step);
        return this.getGridCellCenter(m, c.col, c.row);
      }
      const c = this.trackIndexToGridCell(token.position);
      return this.getGridCellCenter(m, c.col, c.row);
    }
  };

  // ==================== 6-PLAYER HEXAGONAL GEOMETRY ====================
  const HEX_TRACK_SIZE = 78;
  const HEX_STEPS_PER_ARM = 13;
  const HEX_MAX_MAIN_DIST = 76;
  const HEX_ORDERED_COLORS = ['RED', 'BLUE', 'YELLOW', 'PURPLE', 'GREEN', 'ORANGE'];
  const HEX_START_SQUARES = new Set([0, 13, 26, 39, 52, 65]);
  const HEX_STAR_SQUARES = new Set([8, 21, 34, 47, 60, 73]);
  const HEX_SAFE_SQUARES = new Set([0, 8, 13, 21, 26, 34, 39, 47, 52, 60, 65, 73]);

  const HexGeometry = {
    TRACK_SIZE: HEX_TRACK_SIZE,
    MAX_MAIN_TRACK_DISTANCE: HEX_MAX_MAIN_DIST,
    HOME_COLUMN_START,
    HOME_COLUMN_LENGTH,
    FINISHED_POS,
    orderedColors: HEX_ORDERED_COLORS,
    getArmIndex: function (color) {
      const idx = HEX_ORDERED_COLORS.indexOf(color);
      return idx >= 0 ? idx : 0;
    },
    getColorForArm: function (armIndex) {
      return HEX_ORDERED_COLORS[((armIndex % 6) + 6) % 6];
    },
    getStartTrackIndex: function (color) {
      return this.getArmIndex(color) * HEX_STEPS_PER_ARM;
    },
    isSafeSquare: function (pos) { return HEX_SAFE_SQUARES.has(pos); },
    isStarSquare: function (pos) { return HEX_STAR_SQUARES.has(pos); },
    trackIndexToArmCell: function (trackIndex) {
      const norm = ((trackIndex % HEX_TRACK_SIZE) + HEX_TRACK_SIZE) % HEX_TRACK_SIZE;
      const arm = Math.floor(norm / HEX_STEPS_PER_ARM);
      const offset = norm % HEX_STEPS_PER_ARM;
      const nextArm = (arm + 1) % 6;
      switch (offset) {
        case 0:  return { arm, row: 1, col: +1 };
        case 1:  return { arm, row: 2, col: +1 };
        case 2:  return { arm, row: 3, col: +1 };
        case 3:  return { arm, row: 4, col: +1 };
        case 4:  return { arm, row: 5, col: +1 };
        case 5:  return { arm: nextArm, row: 5, col: -1 };
        case 6:  return { arm: nextArm, row: 4, col: -1 };
        case 7:  return { arm: nextArm, row: 3, col: -1 };
        case 8:  return { arm: nextArm, row: 2, col: -1 };
        case 9:  return { arm: nextArm, row: 1, col: -1 };
        case 10: return { arm: nextArm, row: 0, col: -1 };
        case 11: return { arm: nextArm, row: 0, col: 0 };
        case 12: return { arm: nextArm, row: 0, col: +1 };
        default: return { arm, row: 1, col: +1 };
      }
    },
    canLeaveYard: function (dice, mode) {
      return mode === 'OPEN_START' ? (dice === 1 || dice === 6) : dice === 6;
    },
    calculateNextPosition: function (color, currentPos, dice, exactFinish, canEnterHomeColumn) {
      if (exactFinish === undefined) exactFinish = true;
      if (canEnterHomeColumn === undefined) canEnterHomeColumn = true;
      if (currentPos === FINISHED_POS) return FINISHED_POS;
      if (currentPos === -1) return this.getStartTrackIndex(color);

      if (currentPos >= HOME_COLUMN_START && currentPos < HOME_COLUMN_START + HOME_COLUMN_LENGTH) {
        const curStep = currentPos - HOME_COLUMN_START;
        const newStep = curStep + dice;
        if (newStep === HOME_COLUMN_LENGTH) return FINISHED_POS;
        if (newStep < HOME_COLUMN_LENGTH) return HOME_COLUMN_START + newStep;
        return !exactFinish ? FINISHED_POS : currentPos;
      }

      const startIndex = this.getStartTrackIndex(color);
      const dist = currentPos >= startIndex
        ? currentPos - startIndex
        : HEX_TRACK_SIZE - startIndex + currentPos;
      const newDist = dist + dice;
      if (newDist <= HEX_MAX_MAIN_DIST) {
        return (startIndex + newDist) % HEX_TRACK_SIZE;
      }
      if (!canEnterHomeColumn) {
        return (currentPos + dice) % HEX_TRACK_SIZE;
      }
      const homeStep = newDist - (HEX_MAX_MAIN_DIST + 1);
      if (homeStep === HOME_COLUMN_LENGTH) return FINISHED_POS;
      if (homeStep >= 0 && homeStep < HOME_COLUMN_LENGTH) return HOME_COLUMN_START + homeStep;
      return !exactFinish ? FINISHED_POS : currentPos;
    },
    getStepPositions: function (color, fromPos, dice, exactFinish, canEnterHomeColumn) {
      if (fromPos === -1) return [this.getStartTrackIndex(color)];
      const target = this.calculateNextPosition(color, fromPos, dice, exactFinish, canEnterHomeColumn);
      if (target === fromPos) return [];
      const steps = [];
      let curr = fromPos;
      for (let i = 1; i <= dice; i++) {
        const next = this.calculateNextPosition(color, curr, 1, false, canEnterHomeColumn);
        steps.push(next);
        curr = next;
        if (curr === FINISHED_POS) break;
      }
      return steps;
    },
    createMetrics: function (w, h) {
      const widthFactor = 2 + 8 / SQRT3;
      const heightFactor = 4 + SQRT3;
      const innerSide = Math.min((w * 0.96) / widthFactor, (h * 0.96) / heightFactor);
      const cellSize = innerSide / 3;
      const innerApothem = innerSide * SQRT3 / 2;
      const outerApothem = innerApothem + 2 * innerSide;
      const outerRadius = outerApothem * 2 / SQRT3;
      return {
        canvasWidth: w,
        canvasHeight: h,
        center: { x: w / 2, y: h / 2 },
        innerSide,
        cellSize,
        innerApothem,
        outerApothem,
        outerRadius
      };
    },
    armAngleRad: function (arm) { return ((-90 + arm * 60) * Math.PI) / 180; },
    yardAngleRad: function (arm) { return ((-60 + arm * 60) * Math.PI) / 180; },
    armOutwardVec: function (arm) {
      const a = this.armAngleRad(arm);
      return { x: Math.cos(a), y: Math.sin(a) };
    },
    armClockwiseVec: function (arm) {
      const a = this.armAngleRad(arm);
      return { x: -Math.sin(a), y: Math.cos(a) };
    },
    getOuterHexagonVertices: function (m) {
      const verts = [];
      for (let i = 0; i < 6; i++) {
        const a = this.yardAngleRad(i);
        verts.push({ x: m.center.x + m.outerRadius * Math.cos(a), y: m.center.y + m.outerRadius * Math.sin(a) });
      }
      return verts;
    },
    getCenterFinishTriangle: function (m, arm) {
      const u = this.armOutwardVec(arm);
      const v = this.armClockwiseVec(arm);
      const hs = m.innerSide / 2;
      return [
        m.center,
        { x: m.center.x + m.innerApothem * u.x - hs * v.x, y: m.center.y + m.innerApothem * u.y - hs * v.y },
        { x: m.center.x + m.innerApothem * u.x + hs * v.x, y: m.center.y + m.innerApothem * u.y + hs * v.y }
      ];
    },
    getCellCenter: function (m, arm, row, col) {
      const u = this.armOutwardVec(arm);
      const v = this.armClockwiseVec(arm);
      const radial = m.innerApothem + (5 - row + 0.5) * m.cellSize;
      const lateral = col * m.cellSize;
      return { x: m.center.x + radial * u.x + lateral * v.x, y: m.center.y + radial * u.y + lateral * v.y };
    },
    getCellCorners: function (m, arm, row, col) {
      const c = this.getCellCenter(m, arm, row, col);
      const u = this.armOutwardVec(arm);
      const v = this.armClockwiseVec(arm);
      const hc = m.cellSize / 2;
      return [
        { x: c.x + hc * u.x - hc * v.x, y: c.y + hc * u.y - hc * v.y },
        { x: c.x + hc * u.x + hc * v.x, y: c.y + hc * u.y + hc * v.y },
        { x: c.x - hc * u.x + hc * v.x, y: c.y - hc * u.y + hc * v.y },
        { x: c.x - hc * u.x - hc * v.x, y: c.y - hc * u.y - hc * v.y }
      ];
    },
    getYardPolygon: function (m, arm) {
      const nextArm = (arm + 1) % 6;
      const phi = this.yardAngleRad(arm);
      const vIn = { x: m.center.x + m.innerSide * Math.cos(phi), y: m.center.y + m.innerSide * Math.sin(phi) };
      const vOut = { x: m.center.x + m.outerRadius * Math.cos(phi), y: m.center.y + m.outerRadius * Math.sin(phi) };
      const u1 = this.armOutwardVec(arm), v1 = this.armClockwiseVec(arm);
      const vArm1 = {
        x: m.center.x + m.outerApothem * u1.x + (m.innerSide / 2) * v1.x,
        y: m.center.y + m.outerApothem * u1.y + (m.innerSide / 2) * v1.y
      };
      const u2 = this.armOutwardVec(nextArm), v2 = this.armClockwiseVec(nextArm);
      const vArm2 = {
        x: m.center.x + m.outerApothem * u2.x - (m.innerSide / 2) * v2.x,
        y: m.center.y + m.outerApothem * u2.y - (m.innerSide / 2) * v2.y
      };
      return [vIn, vArm1, vOut, vArm2];
    },
    getYardBoxCenter: function (m, arm) {
      const phi = this.yardAngleRad(arm);
      const dist = 2.42 * m.innerSide;
      return { x: m.center.x + dist * Math.cos(phi), y: m.center.y + dist * Math.sin(phi) };
    },
    getYardBoxSize: function (m) { return 0.98 * m.innerSide; },
    getYardSlotCenter: function (m, arm, slotIndex) {
      const boxCenter = this.getYardBoxCenter(m, arm);
      const boxSize = this.getYardBoxSize(m);
      const phi = this.yardAngleRad(arm);
      const er = { x: Math.cos(phi), y: Math.sin(phi) };
      const et = { x: -Math.sin(phi), y: Math.cos(phi) };
      const od = boxSize * 0.325;
      const sx = (slotIndex % 2 === 0) ? -od : od;
      const sy = (slotIndex < 2) ? -od : od;
      return {
        x: boxCenter.x + sx * et.x + sy * er.x,
        y: boxCenter.y + sx * et.y + sy * er.y
      };
    },
    getYardDiceCenter: function (m, arm) {
      return this.getYardBoxCenter(m, arm);
    },
    getYardDiceSize: function (m) {
      return m.cellSize * 1.34;
    },
    getTokenCenter: function (m, token) {
      const arm = this.getArmIndex(token.playerColor);
      if (token.position === -1) {
        return this.getYardSlotCenter(m, arm, token.tokenIndex % 4);
      }
      if (token.position === FINISHED_POS) {
        const u = this.armOutwardVec(arm);
        const v = this.armClockwiseVec(arm);
        const baseDist = m.innerApothem * 0.56;
        const latOffset = ((token.tokenIndex % 4) - 1.5) * (m.cellSize * 0.28);
        return {
          x: m.center.x + baseDist * u.x + latOffset * v.x,
          y: m.center.y + baseDist * u.y + latOffset * v.y
        };
      }
      if (token.position >= HOME_COLUMN_START) {
        const step = Math.max(0, Math.min(HOME_COLUMN_LENGTH - 1, token.position - HOME_COLUMN_START));
        return this.getCellCenter(m, arm, step + 1, 0);
      }
      const cell = this.trackIndexToArmCell(token.position);
      return this.getCellCenter(m, cell.arm, cell.row, cell.col);
    }
  };

  Ludo.Geometry = {
    HOME_COLUMN_START,
    HOME_COLUMN_LENGTH,
    FINISHED_POS,
    Square: SquareGeometry,
    Hex: HexGeometry,
    boardTypeForCount: function (count) {
      return count <= 4 ? 'FOUR_PLAYER_SQUARE' : 'SIX_PLAYER_HEX';
    }
  };
})(window);

// ==================== engine.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  const GAME_MODES = {
    CLASSIC:    { id: 'CLASSIC',    title: 'Classic',      shortSub: '4 Tokens • Roll 6',   desc: '4 tokens each. Roll 6 to enter. First to get all tokens home wins.' },
    QUICK:      { id: 'QUICK',      title: 'Quick Mode',   shortSub: '1 Token Wins',      desc: 'First player to get 1 token into home wins.' },
    OPEN_START: { id: 'OPEN_START', title: 'Open Start',   shortSub: 'Roll 1 or 6',       desc: 'Roll 1 or 6 to enter. Only rolling 6 grants an extra turn.' },
    HEAD_START: { id: 'HEAD_START', title: 'Head Start',   shortSub: 'Start 1–2 On Board',desc: 'Start with 1 or 2 tokens already on your starting square.' },
    TWO_TOKEN:  { id: 'TWO_TOKEN',  title: '2 Token Game', shortSub: 'Only 2 Tokens',     desc: 'Each player plays with 2 tokens.' },
    MASTER:     { id: 'MASTER',     title: 'Master Ludo',  shortSub: 'Capture to Unlock', desc: 'Must capture at least one opponent before entering your home column.' }
  };

  class LudoGameEngine {
    constructor(opts) {
      this.players = (opts.initialPlayers || []).map(p => ({
        color: p.color,
        name: p.name,
        type: p.type,
        hasCapturedOpponent: !!p.hasCapturedOpponent,
        isEliminated: !!p.isEliminated,
        tokens: (p.tokens || []).map(t => Object.assign({}, t))
      }));
      this.gameMode = opts.gameMode || 'CLASSIC';
      this.rules = Object.assign({}, opts.rules);
      this.boardType = opts.boardType || Ludo.Geometry.boardTypeForCount(this.players.length);
      this.currentTurnIndex = Math.max(0, Math.min(this.players.length - 1, opts.initialTurnIndex || 0));
      this.currentDice = opts.initialDice || 0;
      this.hasRolled = !!opts.initialHasRolled;
      this.consecutiveSixes = opts.initialConsecutiveSixes || 0;
      this.winner = opts.winner || null;
      this.totalDiceRolls = opts.initialTotalDiceRolls || 0;
      this.totalTokensSentHome = opts.initialTotalTokensSentHome || 0;
      this.playerCaptures = Object.assign({}, opts.initialPlayerCaptures || {});
      this.statusMessage = opts.statusMessage || ((this.activePlayer() ? this.activePlayer().name : 'Player') + "'s turn! Tap your home dice.");
    }

    geom() {
      return this.boardType === 'FOUR_PLAYER_SQUARE' ? Ludo.Geometry.Square : Ludo.Geometry.Hex;
    }

    activePlayer() {
      return this.players[this.currentTurnIndex];
    }

    isSafeSquare(pos) {
      return this.geom().isSafeSquare(pos);
    }

    isHomePathLockedFor(player) {
      return (this.gameMode === 'MASTER' || !!this.rules.killToEnter) && !player.hasCapturedOpponent;
    }

    isValidDestinationForPlayer(player, nextPos) {
      const g = this.geom();
      if (!this.rules.tokenStacking && nextPos >= 0 && nextPos < g.TRACK_SIZE) {
        if (player.tokens.some(t => !t.isFinished && t.position === nextPos)) return false;
      }
      return true;
    }

    rollDice(forcedRoll) {
      if (this.hasRolled) return this.currentDice;
      this.currentDice = forcedRoll || (Math.floor(Math.random() * 6) + 1);
      this.hasRolled = true;
      this.totalDiceRolls++;
      this.consecutiveSixes = (this.currentDice === 6) ? (this.consecutiveSixes + 1) : 0;
      return this.currentDice;
    }

    getLegalMoves() {
      if (!this.hasRolled || this.winner) return [];
      const player = this.activePlayer();
      if (!player) return [];
      const g = this.geom();
      const canEnterHome = !this.isHomePathLockedFor(player);
      const legal = [];

      for (const token of player.tokens) {
        if (token.isFinished || token.position === g.FINISHED_POS) continue;
        if (token.position === -1) {
          if (g.canLeaveYard(this.currentDice, this.gameMode)) {
            const startPos = g.getStartTrackIndex(player.color);
            if (this.isValidDestinationForPlayer(player, startPos)) {
              legal.push(token.id);
            }
          }
        } else {
          const nextPos = g.calculateNextPosition(
            player.color, token.position, this.currentDice, this.rules.exactFinish, canEnterHome
          );
          if (nextPos !== token.position && this.isValidDestinationForPlayer(player, nextPos)) {
            legal.push(token.id);
          }
        }
      }
      return legal;
    }

    getStepPositionsForToken(tokenId) {
      const player = this.activePlayer();
      const token = player && player.tokens.find(t => t.id === tokenId);
      if (!token) return [];
      const canEnterHome = !this.isHomePathLockedFor(player);
      return this.geom().getStepPositions(
        player.color, token.position, this.currentDice, this.rules.exactFinish, canEnterHome
      );
    }

    makeMove(tokenId) {
      const player = this.activePlayer();
      const token = player && player.tokens.find(t => t.id === tokenId);
      if (!token || !this.getLegalMoves().includes(tokenId)) {
        return { moved: false, capturedCount: 0, capturedColors: [], isWin: false, extraTurn: false, reachedHome: false, unlockedHomePath: false, stepPath: [] };
      }

      const g = this.geom();
      const canEnterHome = !this.isHomePathLockedFor(player);
      const oldPos = token.position;
      const newPos = g.calculateNextPosition(
        player.color, oldPos, this.currentDice, this.rules.exactFinish, canEnterHome
      );
      if (newPos === oldPos) {
        return { moved: false, capturedCount: 0, capturedColors: [], isWin: false, extraTurn: false, reachedHome: false, unlockedHomePath: false, stepPath: [] };
      }

      const stepPath = g.getStepPositions(
        player.color, oldPos, this.currentDice, this.rules.exactFinish, canEnterHome
      );

      let capturedCount = 0;
      const capturedColors = [];
      const canCaptureOnDest = newPos >= 0 && newPos < g.TRACK_SIZE && !(this.rules.safeStars && this.isSafeSquare(newPos));

      token.position = newPos;
      token.isFinished = (newPos === g.FINISHED_POS);

      if (canCaptureOnDest) {
        for (const opp of this.players) {
          if (opp.color === player.color) continue;
          for (const oppToken of opp.tokens) {
            if (oppToken.position === newPos) {
              capturedCount++;
              if (!capturedColors.includes(opp.color)) capturedColors.push(opp.color);
              oppToken.position = -1;
              oppToken.isFinished = false;
            }
          }
        }
      }

      const wasLockedBefore = this.isHomePathLockedFor(player);
      if (capturedCount > 0) {
        this.totalTokensSentHome += capturedCount;
        this.playerCaptures[player.color] = (this.playerCaptures[player.color] || 0) + capturedCount;
        player.hasCapturedOpponent = true;
      }
      const unlockedHomePath = wasLockedBefore && !this.isHomePathLockedFor(player);

      const targetFinished = this.gameMode === 'QUICK' ? 1 : (this.gameMode === 'TWO_TOKEN' ? 2 : player.tokens.length);
      const finishedCount = player.tokens.filter(t => t.isFinished || t.position === g.FINISHED_POS).length;
      const isWin = finishedCount >= targetFinished;
      if (isWin) {
        this.winner = player;
        this.statusMessage = player.name + ' wins the match!';
      }

      const extraOn6 = !!this.rules.extraTurnOn6 && this.currentDice === 6;
      const extraOnCapture = !!this.rules.extraTurnOnCapture && capturedCount > 0;
      const extraOnFinish = (newPos === g.FINISHED_POS) && !isWin;
      const grantExtra = (extraOn6 || extraOnCapture || extraOnFinish) && !isWin;

      if (isWin) {
        this.hasRolled = false;
      } else if (grantExtra) {
        this.hasRolled = false;
        this.currentDice = 0;
        if (unlockedHomePath) {
          this.statusMessage = player.name + ' captured & UNLOCKED Home Path! Bonus roll!';
        } else if (capturedCount > 0) {
          this.statusMessage = player.name + ' captured an opponent! Bonus roll!';
        } else if (extraOnFinish) {
          this.statusMessage = player.name + ' reached home! Bonus roll!';
        } else {
          this.statusMessage = player.name + ' rolled a 6! Roll again!';
        }
      } else {
        this.advanceTurn();
      }

      return {
        moved: true,
        capturedCount,
        capturedColors,
        isWin,
        extraTurn: grantExtra,
        reachedHome: newPos === g.FINISHED_POS,
        unlockedHomePath,
        stepPath
      };
    }

    advanceTurn() {
      const g = this.geom();
      this.hasRolled = false;
      this.currentDice = 0;
      this.consecutiveSixes = 0;
      let nextIdx = (this.currentTurnIndex + 1) % this.players.length;
      let checked = 0;
      while (
        checked < this.players.length &&
        (this.players[nextIdx].isEliminated || this.players[nextIdx].tokens.every(t => t.isFinished || t.position === g.FINISHED_POS))
      ) {
        nextIdx = (nextIdx + 1) % this.players.length;
        checked++;
      }
      this.currentTurnIndex = nextIdx;
      this.statusMessage = this.players[this.currentTurnIndex].name + "'s turn! Tap your home dice.";
    }

    trackDistance(color, pos) {
      const g = this.geom();
      if (pos === -1) return -1;
      if (pos === g.FINISHED_POS) return g.MAX_MAIN_TRACK_DISTANCE + 12;
      if (pos >= g.HOME_COLUMN_START) {
        return (g.MAX_MAIN_TRACK_DISTANCE + 1) + (pos - g.HOME_COLUMN_START);
      }
      const start = g.getStartTrackIndex(color);
      return (pos - start + g.TRACK_SIZE) % g.TRACK_SIZE;
    }

    countThreatsAt(playerColor, pos) {
      const g = this.geom();
      if (pos < 0 || pos >= g.TRACK_SIZE) return 0;
      if (this.rules.safeStars && this.isSafeSquare(pos)) return 0;
      let threats = 0;
      for (const opp of this.players) {
        if (opp.color === playerColor) continue;
        for (const ot of opp.tokens) {
          if (ot.position >= 0 && ot.position < g.TRACK_SIZE) {
            const behind = (pos - ot.position + g.TRACK_SIZE) % g.TRACK_SIZE;
            if (behind >= 1 && behind <= 6) threats++;
          }
        }
      }
      return threats;
    }

    getAiMove(difficulty) {
      const legal = this.getLegalMoves();
      if (!legal.length) return null;
      const player = this.activePlayer();
      const g = this.geom();
      const canEnterHome = !this.isHomePathLockedFor(player);

      if (difficulty === 'AI_EASY') {
        return legal[Math.floor(Math.random() * legal.length)];
      }

      if (difficulty === 'AI_MEDIUM') {
        let bestId = legal[0];
        let bestScore = -1e9;
        for (const id of legal) {
          const t = player.tokens.find(tok => tok.id === id);
          if (!t) continue;
          const nextPos = g.calculateNextPosition(player.color, t.position, this.currentDice, this.rules.exactFinish, canEnterHome);
          let score = 0;
          if (nextPos === g.FINISHED_POS) score += 800;
          if (nextPos >= g.HOME_COLUMN_START && nextPos !== g.FINISHED_POS) score += 300;
          const captures = nextPos >= 0 && nextPos < g.TRACK_SIZE && !(this.rules.safeStars && this.isSafeSquare(nextPos)) &&
            this.players.some(p => p.color !== player.color && p.tokens.some(ot => ot.position === nextPos));
          if (captures) score += 600;
          if (this.rules.safeStars && this.isSafeSquare(nextPos)) score += 120;
          if (t.position === -1) score += 100;
          score -= this.countThreatsAt(player.color, nextPos) * 80;
          score += this.trackDistance(player.color, nextPos);
          if (score > bestScore) { bestScore = score; bestId = id; }
        }
        return bestId;
      }

      // AI_HARD
      let bestMove = legal[0];
      let bestScore = -1e9;
      for (const id of legal) {
        const t = player.tokens.find(tok => tok.id === id);
        if (!t) continue;
        const nextPos = g.calculateNextPosition(player.color, t.position, this.currentDice, this.rules.exactFinish, canEnterHome);
        let score = 0;
        if (nextPos === g.FINISHED_POS) score += 1500;
        if (nextPos >= 0 && nextPos < g.TRACK_SIZE && !(this.rules.safeStars && this.isSafeSquare(nextPos))) {
          let capVal = 0;
          for (const opp of this.players) {
            if (opp.color === player.color) continue;
            for (const ot of opp.tokens) {
              if (ot.position === nextPos) {
                const prog = Math.max(10, this.trackDistance(opp.color, ot.position));
                capVal += 650 + prog * 5;
              }
            }
          }
          if (capVal > 0 && !canEnterHome) capVal += 500;
          score += capVal;
        }
        if (nextPos >= g.HOME_COLUMN_START && nextPos < g.FINISHED_POS) {
          score += 420 + (nextPos - g.HOME_COLUMN_START) * 55;
        }
        if (t.position === -1) score += 170;
        const oldT = this.countThreatsAt(player.color, t.position);
        const newT = this.countThreatsAt(player.color, nextPos);
        if (oldT > 0 && newT === 0) score += 230 * oldT;
        score -= newT * 185;
        const destSafe = nextPos >= 0 && nextPos < g.TRACK_SIZE && this.rules.safeStars && this.isSafeSquare(nextPos);
        const srcSafe = t.position >= 0 && t.position < g.TRACK_SIZE && this.rules.safeStars && this.isSafeSquare(t.position);
        if (destSafe) score += 210;
        if (srcSafe && !destSafe && newT > 0) score -= 90;
        if (!canEnterHome && nextPos >= 0 && nextPos < g.TRACK_SIZE) {
          const preyNearby = this.players.some(opp => opp.color !== player.color && opp.tokens.some(ot =>
            ot.position >= 0 && ot.position < g.TRACK_SIZE &&
            !(this.rules.safeStars && this.isSafeSquare(ot.position)) &&
            (((ot.position - nextPos + g.TRACK_SIZE) % g.TRACK_SIZE) >= 1 && ((ot.position - nextPos + g.TRACK_SIZE) % g.TRACK_SIZE) <= 6)
          ));
          if (preyNearby) score += 160;
        }
        score += this.trackDistance(player.color, nextPos) * 2;
        if (score > bestScore) { bestScore = score; bestMove = id; }
      }
      return bestMove;
    }

    buildMatchSummary(durationSeconds, coinsEarned) {
      if (!this.winner) return null;
      const g = this.geom();
      const winColor = this.winner.color;
      const sorted = this.players.slice().sort((a, b) => {
        if ((b.color === winColor) !== (a.color === winColor)) return b.color === winColor ? 1 : -1;
        const finA = a.tokens.filter(t => t.isFinished || t.position === g.FINISHED_POS).length;
        const finB = b.tokens.filter(t => t.isFinished || t.position === g.FINISHED_POS).length;
        if (finB !== finA) return finB - finA;
        const distA = a.tokens.reduce((acc, t) => acc + Math.max(0, this.trackDistance(a.color, t.position)), 0);
        const distB = b.tokens.reduce((acc, t) => acc + Math.max(0, this.trackDistance(b.color, t.position)), 0);
        if (distB !== distA) return distB - distA;
        return (this.playerCaptures[b.color] || 0) - (this.playerCaptures[a.color] || 0);
      });

      const rankings = sorted.map((p, idx) => ({
        rank: idx + 1,
        playerName: p.name,
        color: p.color,
        playerType: p.type,
        finishedTokens: p.tokens.filter(t => t.isFinished || t.position === g.FINISHED_POS).length,
        totalTokens: p.tokens.length,
        capturesMade: this.playerCaptures[p.color] || 0,
        isWinner: p.color === winColor
      }));

      return {
        winnerName: this.winner.name,
        winnerColor: winColor,
        winnerType: this.winner.type,
        durationSeconds,
        totalDiceRolls: this.totalDiceRolls,
        winnerCaptures: this.playerCaptures[winColor] || 0,
        totalTokensSentHome: this.totalTokensSentHome,
        winnerFinishedTokens: this.winner.tokens.filter(t => t.isFinished || t.position === g.FINISHED_POS).length,
        winnerTotalTokens: this.winner.tokens.length,
        rankings,
        coinsEarned,
        gameMode: this.gameMode,
        playerCount: this.players.length
      };
    }

    toSavedState(elapsedSeconds) {
      return {
        gameMode: this.gameMode,
        rules: this.rules,
        players: this.players,
        currentTurnIndex: this.currentTurnIndex,
        currentDice: this.currentDice,
        hasRolled: this.hasRolled,
        consecutiveSixes: this.consecutiveSixes,
        statusMessage: this.statusMessage,
        boardType: this.boardType,
        totalDiceRolls: this.totalDiceRolls,
        totalTokensSentHome: this.totalTokensSentHome,
        playerCaptures: this.playerCaptures,
        elapsedSeconds: elapsedSeconds || 0
      };
    }
  }

  Ludo.Engine = {
    GAME_MODES,
    LudoGameEngine,
    fromSavedState: function (saved) {
      return new LudoGameEngine({
        initialPlayers: saved.players,
        gameMode: saved.gameMode,
        rules: saved.rules,
        initialTurnIndex: saved.currentTurnIndex,
        initialDice: saved.currentDice,
        initialHasRolled: saved.hasRolled,
        initialConsecutiveSixes: saved.consecutiveSixes,
        boardType: saved.boardType,
        initialTotalDiceRolls: saved.totalDiceRolls,
        initialTotalTokensSentHome: saved.totalTokensSentHome,
        initialPlayerCaptures: saved.playerCaptures,
        statusMessage: saved.statusMessage
      });
    }
  };
})(window);

// ==================== storage.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  const PREFIX = 'royal_ludo_web_v1_';
  const KEYS = {
    COINS: PREFIX + 'coins',
    STATS: PREFIX + 'stats',
    RULES: PREFIX + 'rules',
    SHOP: PREFIX + 'shop_items',
    THEME_PREFS: PREFIX + 'theme_prefs',
    ACTIVE_GAME: PREFIX + 'active_game',
    DAILY_DATE: PREFIX + 'daily_reward_date'
  };

  function defaultRules() {
    return {
      extraTurnOn6: true,
      extraTurnOnCapture: true,
      safeStars: true,
      exactFinish: true,
      killToEnter: false,
      tokenStacking: true,
      startingTokens: 4,
      soundEnabled: true,
      musicEnabled: true,
      sfxEnabled: true,
      musicVolume: 0.45,
      sfxVolume: 0.85,
      diceSoundEnabled: true,
      captureSoundEnabled: true,
      victorySoundEnabled: true,
      buttonSoundEnabled: true,
      vibrationEnabled: true
    };
  }

  function defaultStats() {
    return {
      totalGames: 0,
      totalWins: 0,
      totalCaptures: 0,
      bestWinCoins: 0,
      recentMatches: []
    };
  }

  function defaultThemePrefs() {
    return {
      boardThemeId: 'bg_winter',
      backgroundThemeId: 'bg_winter',
      tokenThemeId: 'token_classic',
      diceThemeId: 'dice_classic',
      effectThemeId: 'effect_gold_trail'
    };
  }

  function readJson(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      if (val == null) {
        global.localStorage.removeItem(key);
      } else {
        global.localStorage.setItem(key, JSON.stringify(val));
      }
    } catch (_) {}
  }

  const Storage = {
    getCoins: function () {
      try {
        const raw = global.localStorage.getItem(KEYS.COINS);
        if (raw === null) return 100;
        const parsed = parseInt(raw, 10);
        return Number.isFinite(parsed) ? Math.max(0, parsed) : 100;
      } catch (_) {
        return 100;
      }
    },
    saveCoins: function (coins) {
      try {
        global.localStorage.setItem(KEYS.COINS, String(Math.max(0, Math.floor(coins))));
      } catch (_) {}
    },
    getRules: function () {
      return Object.assign(defaultRules(), readJson(KEYS.RULES, {}));
    },
    saveRules: function (rules) {
      writeJson(KEYS.RULES, Object.assign(defaultRules(), rules || {}));
    },
    getStats: function () {
      const s = Object.assign(defaultStats(), readJson(KEYS.STATS, {}));
      if (!Array.isArray(s.recentMatches)) s.recentMatches = [];
      return s;
    },
    saveStats: function (stats) {
      writeJson(KEYS.STATS, stats);
    },
    getShopItems: function () {
      const saved = readJson(KEYS.SHOP, null);
      return Array.isArray(saved) ? saved : null;
    },
    saveShopItems: function (items) {
      writeJson(KEYS.SHOP, items);
    },
    getThemePrefs: function () {
      return Object.assign(defaultThemePrefs(), readJson(KEYS.THEME_PREFS, {}));
    },
    saveThemePrefs: function (prefs) {
      writeJson(KEYS.THEME_PREFS, Object.assign(defaultThemePrefs(), prefs || {}));
    },
    getActiveGame: function () {
      const g = readJson(KEYS.ACTIVE_GAME, null);
      if (!g || !Array.isArray(g.players) || g.players.length < 2) return null;
      return g;
    },
    saveActiveGame: function (state) {
      writeJson(KEYS.ACTIVE_GAME, state);
    },
    getLastDailyRewardDate: function () {
      try {
        return global.localStorage.getItem(KEYS.DAILY_DATE) || '';
      } catch (_) {
        return '';
      }
    },
    saveLastDailyRewardDate: function (dateStr) {
      try {
        global.localStorage.setItem(KEYS.DAILY_DATE, String(dateStr || ''));
      } catch (_) {}
    },
    clearAll: function () {
      try {
        Object.keys(KEYS).forEach(k => global.localStorage.removeItem(KEYS[k]));
      } catch (_) {}
    },
    defaultRules,
    defaultStats,
    defaultThemePrefs
  };

  function mergeCatalogWithSaved(savedList, savedPrefs) {
    const prefs = savedPrefs || Storage.getThemePrefs();
    const savedMap = {};
    if (Array.isArray(savedList)) {
      savedList.forEach(item => {
        if (item && item.id) savedMap[item.id] = item;
      });
    }

    const items = Ludo.Themes.SHOP_CATALOG.map(cat => {
      const existing = savedMap[cat.id];
      const unlocked = existing ? (!!existing.isUnlocked || cat.price === 0) : (cat.price === 0);
      return {
        id: cat.id,
        name: cat.name,
        type: cat.type,
        price: cat.price,
        desc: cat.desc,
        isUnlocked: unlocked,
        isSelected: false
      };
    });

    const selectedByType = {
      BOARD: prefs.boardThemeId || 'bg_winter',
      TOKEN: prefs.tokenThemeId || 'token_classic',
      DICE: prefs.diceThemeId || 'dice_classic',
      EFFECT: prefs.effectThemeId || 'effect_gold_trail'
    };

    ['BOARD', 'TOKEN', 'DICE', 'EFFECT'].forEach(type => {
      const targetId = selectedByType[type];
      let matched = items.find(i => i.type === type && i.id === targetId && i.isUnlocked);
      if (!matched) {
        const existingSel = items.find(i => i.type === type && savedMap[i.id] && savedMap[i.id].isSelected && i.isUnlocked);
        matched = existingSel || items.find(i => i.type === type && i.id === Ludo.Themes.defaultIdFor(type)) || items.find(i => i.type === type);
      }
      if (matched) matched.isSelected = true;
    });

    return items;
  }

  function computeThemePreferences(items) {
    const boardSel = items.find(i => i.type === 'BOARD' && i.isSelected);
    const tokenSel = items.find(i => i.type === 'TOKEN' && i.isSelected);
    const diceSel = items.find(i => i.type === 'DICE' && i.isSelected);
    const effectSel = items.find(i => i.type === 'EFFECT' && i.isSelected);
    const boardId = boardSel ? boardSel.id : 'bg_winter';
    return {
      boardThemeId: boardId,
      backgroundThemeId: Ludo.Themes.pairedBackgroundForBoard(boardId),
      tokenThemeId: tokenSel ? tokenSel.id : 'token_classic',
      diceThemeId: diceSel ? diceSel.id : 'dice_classic',
      effectThemeId: effectSel ? effectSel.id : 'effect_gold_trail'
    };
  }

  let cachedItems = null;
  function ensureItems() {
    if (!cachedItems) {
      cachedItems = mergeCatalogWithSaved(Storage.getShopItems(), Storage.getThemePrefs());
      Storage.saveShopItems(cachedItems);
      Storage.saveThemePrefs(computeThemePreferences(cachedItems));
    }
    return cachedItems;
  }

  function todayDateKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const Shop = {
    getCoins: function () {
      return Storage.getCoins();
    },
    addCoins: function (amount) {
      const next = Math.max(0, Storage.getCoins() + Math.floor(amount));
      Storage.saveCoins(next);
      return next;
    },
    getItems: function () {
      return ensureItems().map(i => Object.assign({}, i));
    },
    getThemePreferences: function () {
      return computeThemePreferences(ensureItems());
    },
    purchaseItem: function (itemId) {
      const items = ensureItems();
      const target = items.find(i => i.id === itemId);
      if (!target) return { ok: false, message: 'Item not found.' };
      if (target.isUnlocked) {
        return this.equipItem(itemId);
      }
      const balance = Storage.getCoins();
      if (balance < target.price) {
        return { ok: false, message: `Not enough coins! Need ${target.price} coins.` };
      }
      Storage.saveCoins(balance - target.price);
      target.isUnlocked = true;
      items.forEach(i => {
        if (i.type === target.type) i.isSelected = (i.id === target.id);
      });
      Storage.saveShopItems(items);
      const prefs = computeThemePreferences(items);
      Storage.saveThemePrefs(prefs);
      return { ok: true, message: `${target.name} unlocked and equipped!`, prefs };
    },
    equipItem: function (itemId) {
      const items = ensureItems();
      const target = items.find(i => i.id === itemId);
      if (!target) return { ok: false, message: 'Item not found.' };
      if (!target.isUnlocked) {
        return { ok: false, message: 'Unlock this theme first!' };
      }
      items.forEach(i => {
        if (i.type === target.type) i.isSelected = (i.id === target.id);
      });
      Storage.saveShopItems(items);
      const prefs = computeThemePreferences(items);
      Storage.saveThemePrefs(prefs);
      return { ok: true, message: `${target.name} equipped!`, prefs };
    },
    unequipItem: function (itemId) {
      const items = ensureItems();
      const target = items.find(i => i.id === itemId);
      if (!target) return { ok: false, message: 'Item not found.' };
      const defId = Ludo.Themes.defaultIdFor(target.type);
      if (target.id === defId) {
        return { ok: false, message: `${target.name} is already the default theme.` };
      }
      items.forEach(i => {
        if (i.type === target.type) i.isSelected = (i.id === defId);
      });
      Storage.saveShopItems(items);
      const prefs = computeThemePreferences(items);
      Storage.saveThemePrefs(prefs);
      const defItem = items.find(i => i.id === defId);
      return { ok: true, message: `Reverted to ${defItem ? defItem.name : 'Default'}!`, prefs };
    },
    canClaimDailyReward: function () {
      return Storage.getLastDailyRewardDate() !== todayDateKey();
    },
    claimDailyReward: function () {
      if (!this.canClaimDailyReward()) {
        return { ok: false, coins: Storage.getCoins() };
      }
      Storage.saveLastDailyRewardDate(todayDateKey());
      const coins = this.addCoins(150);
      return { ok: true, coins };
    },
    resetAll: function () {
      Storage.clearAll();
      cachedItems = null;
      Storage.saveCoins(100);
      Storage.saveRules(defaultRules());
      Storage.saveStats(defaultStats());
      ensureItems();
    }
  };

  Ludo.Storage = Storage;
  Ludo.Shop = Shop;
})(window);

// ==================== audio.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  const SOUND_BASE = './sound/';
  const FILES = {
    bgm: 'Island Adventure.mp3',
    dice: 'Ludo Dice Roll.mp3',
    unlock: 'Ludo Home Column Unlock.mp3',
    six: 'Ludo Six Bonus Chime.mp3',
    capture: 'Ludo Token Capture.mp3',
    click: 'Premium UI Button Click.mp3',
    victory: 'Victory Bell Fanfare.mp3'
  };

  function makeAudio(filename, loop) {
    try {
      const audio = new Audio(encodeURI(SOUND_BASE + filename));
      audio.preload = 'auto';
      audio.loop = !!loop;
      audio.addEventListener('error', function () {});
      return audio;
    } catch (_) {
      return null;
    }
  }

  let rules = null;
  let bgm = null;
  let sfxPool = {};
  let bgmStartedOnce = false;
  let isDucking = false;
  let duckTimer = null;
  let isBackgrounded = false;
  let lastClickAt = 0;
  let unlockedGesture = false;

  function ensureLoaded() {
    if (!bgm) {
      bgm = makeAudio(FILES.bgm, true);
    }
    Object.keys(FILES).forEach(key => {
      if (key !== 'bgm' && !sfxPool[key]) {
        sfxPool[key] = makeAudio(FILES[key], false);
      }
    });
  }

  function isMusicActive() {
    return !!rules && rules.soundEnabled && rules.musicEnabled && rules.musicVolume > 0.001;
  }

  function isSfxActive() {
    return !!rules && rules.soundEnabled && rules.sfxEnabled && rules.sfxVolume > 0.001;
  }

  function syncBgmVolume() {
    if (!bgm || !rules) return;
    const base = Math.max(0, Math.min(1, Number(rules.musicVolume) || 0));
    bgm.volume = isDucking ? Math.min(base, base * 0.28) : base;
  }

  function safePlay(audio, volume, restart) {
    if (!audio) return;
    try {
      audio.volume = Math.max(0, Math.min(1, volume));
      if (restart) {
        audio.currentTime = 0;
      }
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {});
      }
    } catch (_) {}
  }

  function playSfx(key, enabled) {
    if (!enabled || !isSfxActive()) return;
    ensureLoaded();
    const vol = Math.max(0, Math.min(1, Number(rules.sfxVolume) || 0));
    const base = sfxPool[key];
    if (!base) return;
    if (key === 'click' || key === 'victory') {
      safePlay(base, vol, true);
    } else {
      try {
        if (!base.paused && base.currentTime > 0 && base.currentTime < 0.35) {
          const clone = base.cloneNode(true);
          safePlay(clone, vol, false);
        } else {
          safePlay(base, vol, true);
        }
      } catch (_) {
        safePlay(base, vol, true);
      }
    }
  }

  function setupGestureUnlock() {
    if (unlockedGesture) return;
    const onGesture = function () {
      unlockedGesture = true;
      ensureLoaded();
      if (isMusicActive() && !isBackgrounded) {
        AudioManager.playBackgroundMusic();
      }
      global.removeEventListener('pointerdown', onGesture, true);
      global.removeEventListener('keydown', onGesture, true);
    };
    global.addEventListener('pointerdown', onGesture, { capture: true, passive: true });
    global.addEventListener('keydown', onGesture, { capture: true, passive: true });
  }

  const AudioManager = {
    init: function (initialRules) {
      rules = Object.assign({}, initialRules);
      ensureLoaded();
      setupGestureUnlock();
      if (isMusicActive() && unlockedGesture && !isBackgrounded) {
        this.playBackgroundMusic();
      }
    },
    applyRules: function (newRules) {
      rules = Object.assign({}, newRules);
      syncBgmVolume();
      if (isMusicActive() && !isBackgrounded) {
        if (unlockedGesture || bgmStartedOnce) {
          this.playBackgroundMusic();
        }
      } else {
        this.stopBackgroundMusic();
      }
      if (!isSfxActive()) {
        this.stopAllSfx();
      }
    },
    playBackgroundMusic: function () {
      if (!isMusicActive() || isBackgrounded) return;
      ensureLoaded();
      if (!bgm) return;
      syncBgmVolume();
      if (!bgm.paused) return;
      bgmStartedOnce = true;
      safePlay(bgm, bgm.volume, false);
    },
    stopBackgroundMusic: function () {
      if (!bgm) return;
      try {
        bgm.pause();
      } catch (_) {}
    },
    playDiceRoll: function () {
      playSfx('dice', rules && rules.diceSoundEnabled);
    },
    playSixBonus: function () {
      playSfx('six', rules && rules.diceSoundEnabled);
    },
    playCapture: function () {
      playSfx('capture', rules && rules.captureSoundEnabled);
    },
    playUnlock: function () {
      playSfx('unlock', rules && (rules.captureSoundEnabled || rules.victorySoundEnabled));
    },
    playButtonClick: function () {
      const now = Date.now();
      if (now - lastClickAt < 45) return;
      lastClickAt = now;
      playSfx('click', rules && rules.buttonSoundEnabled);
    },
    playVictory: function () {
      if (!rules || !rules.victorySoundEnabled || !isSfxActive()) return;
      if (duckTimer) clearTimeout(duckTimer);
      isDucking = true;
      syncBgmVolume();
      playSfx('victory', true);
      duckTimer = setTimeout(function () {
        isDucking = false;
        syncBgmVolume();
      }, 3600);
    },
    setMasterMute: function (muted) {
      if (!rules) return;
      rules.soundEnabled = !muted;
      this.applyRules(rules);
    },
    setMusicVolume: function (vol) {
      if (!rules) return;
      rules.musicVolume = Math.max(0, Math.min(1, vol));
      this.applyRules(rules);
    },
    setSfxVolume: function (vol) {
      if (!rules) return;
      rules.sfxVolume = Math.max(0, Math.min(1, vol));
      this.applyRules(rules);
    },
    stopAllSfx: function () {
      Object.keys(sfxPool).forEach(k => {
        const a = sfxPool[k];
        if (a) {
          try {
            a.pause();
            a.currentTime = 0;
          } catch (_) {}
        }
      });
    },
    onAppBackgrounded: function () {
      isBackgrounded = true;
      this.stopBackgroundMusic();
      this.stopAllSfx();
    },
    onAppForegrounded: function () {
      isBackgrounded = false;
      if (isMusicActive() && unlockedGesture) {
        this.playBackgroundMusic();
      }
    },
    vibrate: function (ms) {
      if (!rules || !rules.soundEnabled || !rules.vibrationEnabled) return;
      try {
        if (global.navigator && typeof global.navigator.vibrate === 'function') {
          global.navigator.vibrate(ms || 25);
        }
      } catch (_) {}
    }
  };

  Ludo.Audio = AudioManager;
})(window);

// ==================== particles.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  function hexToRgba(hex, alpha) {
    if (!hex || typeof hex !== 'string') return `rgba(255,255,255,${alpha})`;
    if (hex.startsWith('rgba') || hex.startsWith('rgb')) return hex;
    let c = hex.replace('#', '');
    if (c.length === 3) {
      c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    }
    const num = parseInt(c, 16);
    if (!Number.isFinite(num)) return `rgba(255,255,255,${alpha})`;
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha))})`;
  }

  function drawDiamondSpark(ctx, x, y, radius, fillRgba, strokeAlpha) {
    if (radius <= 0.5) return;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y - radius);
    ctx.lineTo(x + radius * 0.7, y);
    ctx.lineTo(x, y + radius);
    ctx.lineTo(x - radius * 0.7, y);
    ctx.closePath();
    ctx.fillStyle = fillRgba;
    ctx.fill();
    ctx.strokeStyle = `rgba(255,255,255,${Math.max(0, Math.min(1, strokeAlpha * 0.65))})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  function quadBezier(p0, p1, p2, t) {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
    };
  }

  function spawnTokenMoveParticles(fromPt, toPt, cellSize, tokenColorHex, effectId, nowMs, isFinishMove) {
    const ep = Ludo.Themes.getEffectPalette(effectId);
    const dx = toPt.x - fromPt.x;
    const dy = toPt.y - fromPt.y;
    const count = isFinishMove ? 12 : 7;
    const out = [];
    for (let i = 0; i < count; i++) {
      const frac = count > 1 ? i / (count - 1) : 0.5;
      const angle = ((i * 51.4 + (nowMs % 360)) * Math.PI) / 180;
      const speed = cellSize * (isFinishMove ? 0.85 : 0.42) * (0.65 + (i % 3) * 0.25);
      const primary = i % 3 === 0 ? tokenColorHex : (i % 3 === 1 ? ep.primary : ep.secondary);
      out.push({
        ox: fromPt.x + dx * frac,
        oy: fromPt.y + dy * frac,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        primaryColor: primary,
        sparkColor: ep.spark,
        radiusFraction: isFinishMove ? 0.16 : (0.13 - frac * 0.03),
        createdAtMs: nowMs + i * 14,
        durationMs: isFinishMove ? 620 : 460
      });
    }
    return out;
  }

  function drawMoveTrailParticles(ctx, particles, nowMs, cellSize) {
    if (!particles || !particles.length) return;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const elapsed = nowMs - p.createdAtMs;
      if (elapsed < 0 || elapsed >= p.durationMs) continue;
      const t = Math.max(0, Math.min(1, elapsed / p.durationMs));
      const easeOut = 1 - (1 - t) * (1 - t);
      const alpha = Math.pow(1 - t, 1.25);
      const cx = p.ox + p.vx * easeOut;
      const cy = p.oy + p.vy * easeOut;
      const r = Math.max(1.5, cellSize * p.radiusFraction * (1 - t * 0.45));

      ctx.beginPath();
      ctx.arc(cx, cy, r * 2.1, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(p.primaryColor, alpha * 0.38);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(p.primaryColor, alpha * 0.92);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.48, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(p.sparkColor, alpha * 0.95);
      ctx.fill();
    }
  }

  function drawSafeZoneAmbientShimmer(ctx, center, cellSize, phaseRad, effectId, phaseOffset) {
    const ep = Ludo.Themes.getEffectPalette(effectId);
    const phase = phaseRad + (phaseOffset || 0);
    const pulse = 0.5 + 0.5 * Math.sin(phase * 2);

    ctx.beginPath();
    ctx.arc(center.x, center.y, cellSize * (0.43 + pulse * 0.07), 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(ep.primary, 0.12 + pulse * 0.14);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(center.x, center.y, cellSize * (0.42 + pulse * 0.04), 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba('#FFD54F', 0.25 + pulse * 0.28);
    ctx.lineWidth = Math.max(1, cellSize * 0.045);
    ctx.stroke();

    const orbitR = cellSize * 0.42;
    for (let i = 0; i < 3; i++) {
      const ang = phase + i * ((2 * Math.PI) / 3);
      const px = center.x + orbitR * Math.cos(ang);
      const py = center.y + orbitR * Math.sin(ang);
      const moteAlpha = 0.4 + 0.45 * ((Math.sin(phase * 2 + i * 2.1) + 1) * 0.5);
      const moteSize = cellSize * (0.055 + 0.025 * pulse);

      ctx.beginPath();
      ctx.arc(px, py, moteSize * 1.9, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(ep.spark, moteAlpha * 0.45);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, moteSize, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba('#FFF59D', moteAlpha);
      ctx.fill();
    }
  }

  function drawSafeZoneLandingBurst(ctx, center, cellSize, progress, playerColorHex, effectId) {
    const t = Math.max(0, Math.min(1, progress));
    if (t >= 1) return;
    const ep = Ludo.Themes.getEffectPalette(effectId);
    const easeOut = 1 - (1 - t) * (1 - t);
    const alpha = Math.pow(1 - t, 1.2);
    const ringR = cellSize * (0.36 + easeOut * 1.15);

    ctx.beginPath();
    ctx.arc(center.x, center.y, ringR * 0.78, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba('#FFF59D', alpha * 0.3);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(center.x, center.y, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba('#FFD54F', alpha * 0.92);
    ctx.lineWidth = Math.max(1.2, cellSize * 0.08 * (1 - t * 0.55));
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(center.x, center.y, ringR * 0.62, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(playerColorHex, alpha * 0.75);
    ctx.lineWidth = Math.max(1, cellSize * 0.05);
    ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const ang = ((i * 45 + t * 55) * Math.PI) / 180;
      const dist = cellSize * (0.32 + easeOut * 0.95);
      const sx = center.x + dist * Math.cos(ang);
      const sy = center.y + dist * Math.sin(ang);
      const col = i % 2 === 0 ? '#FFEB3B' : ep.spark;
      drawDiamondSpark(ctx, sx, sy, cellSize * 0.13 * (1 - t * 0.55), hexToRgba(col, alpha), alpha);
    }
  }

  function drawCaptureParticleBurst(ctx, burstCenter, victimTargets, cellSize, progress, attackerColorHex, effectId) {
    const t = Math.max(0, Math.min(1, progress));
    if (t >= 1) return;
    const ep = Ludo.Themes.getEffectPalette(effectId);
    const easeOut = 1 - (1 - t) * (1 - t);
    const alpha = 1 - t;
    const ringRadius = cellSize * 0.32 + cellSize * 2.0 * easeOut;

    if (t < 0.35) {
      const flashAlpha = (0.35 - t) / 0.35;
      const grad = ctx.createRadialGradient(
        burstCenter.x, burstCenter.y, 0,
        burstCenter.x, burstCenter.y, cellSize * 1.1
      );
      grad.addColorStop(0, `rgba(255,255,255,${flashAlpha * 0.9})`);
      grad.addColorStop(1, hexToRgba(ep.primary, 0));
      ctx.beginPath();
      ctx.arc(burstCenter.x, burstCenter.y, cellSize * 1.1, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(burstCenter.x, burstCenter.y, ringRadius * 0.72, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(ep.primary, alpha * 0.36);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(burstCenter.x, burstCenter.y, ringRadius, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(attackerColorHex, alpha * 0.95);
    ctx.lineWidth = Math.max(1.5, cellSize * (0.14 * (1 - t) + 0.04));
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(burstCenter.x, burstCenter.y, ringRadius * 0.62, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(ep.spark, alpha * 0.9);
    ctx.lineWidth = Math.max(1.2, cellSize * 0.06);
    ctx.stroke();

    const primaryVictimHex = (victimTargets && victimTargets.length)
      ? Ludo.Themes.PLAYER_COLORS[victimTargets[0].color].color
      : ep.secondary;

    for (let s = 0; s < 14; s++) {
      const baseAng = ((s * (360 / 14) + t * 42) * Math.PI) / 180;
      const speedScale = s % 2 === 0 ? 1.75 : 1.25;
      const sparkDist = cellSize * (0.28 + speedScale * easeOut);
      const sx = burstCenter.x + sparkDist * Math.cos(baseAng);
      const sy = burstCenter.y + sparkDist * Math.sin(baseAng);
      const col = s % 3 === 0 ? ep.primary : (s % 3 === 1 ? primaryVictimHex : ep.spark);
      const r = cellSize * (s % 2 === 0 ? 0.15 : 0.11) * (1 - t * 0.5);
      if (s % 2 === 0) {
        drawDiamondSpark(ctx, sx, sy, r * 1.2, hexToRgba(col, alpha), alpha);
      } else {
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(col, alpha);
        ctx.fill();
      }
    }

    if (t >= 0.06 && t <= 0.96 && victimTargets && victimTargets.length) {
      const flightT = Math.max(0, Math.min(1, (t - 0.06) / 0.9));
      const flightEase = 1 - Math.pow(1 - flightT, 3);
      const orbAlpha = flightT > 0.78 ? Math.max(0, (1 - flightT) / 0.22) : 1;

      victimTargets.forEach(vt => {
        const vHex = Ludo.Themes.PLAYER_COLORS[vt.color].color;
        const ctrl = {
          x: (burstCenter.x + vt.target.x) * 0.5,
          y: (burstCenter.y + vt.target.y) * 0.5 - cellSize * 1.6
        };

        for (let tailIdx = 4; tailIdx >= 0; tailIdx--) {
          const tailT = Math.max(0, Math.min(1, flightEase - tailIdx * 0.055));
          const pos = quadBezier(burstCenter, ctrl, vt.target, tailT);
          const tailFactor = 1 - tailIdx * 0.18;
          const r = cellSize * (0.22 - tailIdx * 0.03);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, r * 1.35, 0, Math.PI * 2);
          ctx.fillStyle = hexToRgba(vHex, orbAlpha * tailFactor * 0.75);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, r * 0.55, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${orbAlpha * tailFactor * 0.85})`;
          ctx.fill();
        }

        const headPos = quadBezier(burstCenter, ctrl, vt.target, flightEase);
        const headR = cellSize * 0.3;
        ctx.beginPath();
        ctx.arc(headPos.x, headPos.y + cellSize * 0.08, headR * 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,0,0,${orbAlpha * 0.28})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(headPos.x, headPos.y, headR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${orbAlpha})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(headPos.x, headPos.y, headR * 0.76, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(vHex, orbAlpha);
        ctx.fill();
      });
    }
  }

  function drawUnlockBurst(ctx, center, cellSize, progress, playerColorHex, effectId) {
    const t = Math.max(0, Math.min(1, progress));
    if (t >= 1) return;
    const ep = Ludo.Themes.getEffectPalette(effectId);
    const easeOut = 1 - (1 - t) * (1 - t);
    const alpha = 1 - t;
    const ringR = cellSize * (0.4 + easeOut * 1.6);

    ctx.beginPath();
    ctx.arc(center.x, center.y, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba('#FFD54F', alpha * 0.95);
    ctx.lineWidth = Math.max(1.5, cellSize * 0.1 * (1 - t * 0.5));
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(center.x, center.y, ringR * 0.7, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(playerColorHex, alpha * 0.85);
    ctx.lineWidth = Math.max(1.2, cellSize * 0.06);
    ctx.stroke();

    for (let i = 0; i < 10; i++) {
      const ang = ((i * 36 + t * 80) * Math.PI) / 180;
      const dist = cellSize * (0.3 + easeOut * 1.35);
      drawDiamondSpark(
        ctx,
        center.x + dist * Math.cos(ang),
        center.y + dist * Math.sin(ang),
        cellSize * 0.15 * (1 - t * 0.45),
        hexToRgba(i % 2 === 0 ? '#FFD54F' : ep.spark, alpha),
        alpha
      );
    }
  }

  Ludo.Particles = {
    hexToRgba,
    spawnTokenMoveParticles,
    drawMoveTrailParticles,
    drawSafeZoneAmbientShimmer,
    drawSafeZoneLandingBurst,
    drawCaptureParticleBurst,
    drawUnlockBurst
  };
})(window);

// ==================== boardRenderer.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  const { hexToRgba } = Ludo.Particles;

  function drawStar(ctx, cx, cy, r, fill, stroke, lineWidth) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (-Math.PI / 2) + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r : r * 0.44;
      const x = cx + rad * Math.cos(ang);
      const y = cy + rad * Math.sin(ang);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth || 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDirectionArrow(ctx, center, ux, uy, size, color) {
    const px = -uy;
    const py = ux;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(center.x + ux * size * 0.48, center.y + uy * size * 0.48);
    ctx.lineTo(center.x - ux * size * 0.34 + px * size * 0.4, center.y - uy * size * 0.34 + py * size * 0.4);
    ctx.lineTo(center.x - ux * size * 0.16, center.y - uy * size * 0.16);
    ctx.lineTo(center.x - ux * size * 0.34 - px * size * 0.4, center.y - uy * size * 0.34 - py * size * 0.4);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawPadlock(ctx, cx, cy, size) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.85, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.68)';
    ctx.fill();
    ctx.strokeStyle = '#FFD54F';
    ctx.lineWidth = Math.max(1, size * 0.12);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy - size * 0.12, size * 0.25, Math.PI, 0, false);
    ctx.strokeStyle = '#FFD54F';
    ctx.lineWidth = Math.max(1.2, size * 0.14);
    ctx.stroke();

    const bw = size * 0.62;
    const bh = size * 0.48;
    ctx.fillStyle = '#FFD54F';
    ctx.beginPath();
    ctx.roundRect(cx - bw / 2, cy - size * 0.12, bw, bh, size * 0.1);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy + size * 0.12, size * 0.08, 0, Math.PI * 2);
    ctx.fillStyle = '#3E2707';
    ctx.fill();
    ctx.restore();
  }

  function drawThemedToken(ctx, cx, cy, radius, colorHex, tokenStyleId, isLegal, pulseT, effectId) {
    const pColor = Object.values(Ludo.Themes.PLAYER_COLORS).find(c => c.color === colorHex) || {
      color: colorHex, light: '#FFFFFF', dark: '#222222'
    };
    const ep = Ludo.Themes.getEffectPalette(effectId);

    ctx.save();
    if (isLegal) {
      const haloR = radius * (1.32 + 0.16 * pulseT);
      ctx.beginPath();
      ctx.arc(cx, cy, haloR * 1.12, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(ep.primary, 0.22 + 0.16 * pulseT);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba('#FFFFFF', 0.72 + 0.25 * pulseT);
      ctx.lineWidth = Math.max(1.5, radius * 0.18);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(cx, cy + radius * 0.15, radius * 1.04, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.fill();

    let rimFill = '#FFFFFF';
    if (tokenStyleId === 'token_gold' || tokenStyleId === 'token_dragon' || tokenStyleId === 'token_royal') rimFill = '#FFD54F';
    else if (tokenStyleId === 'token_neon') rimFill = '#00E5FF';
    else if (tokenStyleId === 'token_wooden') rimFill = '#8D5524';
    else if (tokenStyleId === 'token_pearl') rimFill = '#F8F9FA';
    else if (tokenStyleId === 'token_crystal') rimFill = '#B2EBF2';
    else if (tokenStyleId === 'token_shield') rimFill = '#CFD8DC';
    else if (tokenStyleId === 'token_flame') rimFill = '#FFAB40';

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = rimFill;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.38)';
    ctx.lineWidth = Math.max(1, radius * 0.08);
    ctx.stroke();

    const bodyGrad = ctx.createRadialGradient(
      cx - radius * 0.28, cy - radius * 0.28, radius * 0.08,
      cx, cy, radius * 0.84
    );
    bodyGrad.addColorStop(0, pColor.light);
    bodyGrad.addColorStop(0.55, pColor.color);
    bodyGrad.addColorStop(1, pColor.dark);

    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.82, 0, Math.PI * 2);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    if (tokenStyleId === 'token_gold' || tokenStyleId === 'token_royal') {
      drawStar(ctx, cx, cy, radius * 0.44, '#FFF8E1', '#8C6214', Math.max(0.8, radius * 0.06));
    } else if (tokenStyleId === 'token_neon') {
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.52, 0, Math.PI * 2);
      ctx.strokeStyle = '#18FFFF';
      ctx.lineWidth = Math.max(1.2, radius * 0.12);
      ctx.stroke();
    } else if (tokenStyleId === 'token_crystal' || tokenStyleId === 'token_flame' || tokenStyleId === 'token_dragon') {
      ctx.beginPath();
      ctx.moveTo(cx, cy - radius * 0.42);
      ctx.lineTo(cx + radius * 0.34, cy);
      ctx.lineTo(cx, cy + radius * 0.42);
      ctx.lineTo(cx - radius * 0.34, cy);
      ctx.closePath();
      ctx.fillStyle = tokenStyleId === 'token_flame' ? '#FFE082' : 'rgba(255,255,255,0.85)';
      ctx.fill();
    } else if (tokenStyleId === 'token_shield') {
      ctx.beginPath();
      ctx.moveTo(cx - radius * 0.3, cy - radius * 0.3);
      ctx.lineTo(cx + radius * 0.3, cy - radius * 0.3);
      ctx.lineTo(cx + radius * 0.26, cy + radius * 0.12);
      ctx.lineTo(cx, cy + radius * 0.38);
      ctx.lineTo(cx - radius * 0.26, cy + radius * 0.12);
      ctx.closePath();
      ctx.fillStyle = '#ECEFF1';
      ctx.fill();
    } else if (tokenStyleId === 'token_wooden') {
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.46, 0, Math.PI * 2);
      ctx.fillStyle = '#D4A738';
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.45, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.72)';
      ctx.lineWidth = Math.max(1, radius * 0.09);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(cx - radius * 0.25, cy - radius * 0.27, radius * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.58)';
    ctx.fill();

    ctx.restore();
  }

  // ==================== 4-PLAYER SQUARE BOARD DRAW ====================
  function drawSquareBoardBase(ctx, w, h, opts) {
    const Sq = Ludo.Geometry.Square;
    const m = Sq.createMetrics(w, h);
    const pal = Ludo.Themes.getBoardPalette(opts.boardThemeId);
    const epId = opts.effectThemeId || 'effect_gold_trail';
    const pad = m.cellSize * 0.42;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(m.left - pad, m.top - pad, m.boardSize + pad * 2, m.boardSize + pad * 2, m.cellSize * 0.9);
    ctx.fillStyle = pal.frame;
    ctx.fill();
    ctx.strokeStyle = pal.trim;
    ctx.lineWidth = Math.max(2, m.cellSize * 0.12);
    ctx.stroke();

    ctx.fillStyle = pal.cell;
    ctx.fillRect(m.left, m.top, m.boardSize, m.boardSize);

    for (let i = 0; i < Sq.TRACK_SIZE; i++) {
      const cell = Sq.trackIndexToGridCell(i);
      const tl = Sq.getGridCellTopLeft(m, cell.col, cell.row);
      let fill = pal.cell;
      let startColor = null;
      if (i === 0) startColor = 'RED';
      else if (i === 13) startColor = 'GREEN';
      else if (i === 26) startColor = 'YELLOW';
      else if (i === 39) startColor = 'BLUE';

      if (startColor) fill = Ludo.Themes.PLAYER_COLORS[startColor].color;
      else if (Sq.isStarSquare(i)) fill = hexToRgba(pal.glow, 0.25);

      ctx.fillStyle = fill;
      ctx.fillRect(tl.x, tl.y, m.cellSize, m.cellSize);
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = Math.max(0.8, m.cellSize * 0.04);
      ctx.strokeRect(tl.x, tl.y, m.cellSize, m.cellSize);

      const cc = Sq.getGridCellCenter(m, cell.col, cell.row);
      if (startColor) {
        const dirs = { RED: [1, 0], GREEN: [0, 1], YELLOW: [-1, 0], BLUE: [0, -1] };
        const d = dirs[startColor];
        drawDirectionArrow(ctx, cc, d[0], d[1], m.cellSize * 0.72, '#FFFFFF');
      } else if (Sq.isStarSquare(i)) {
        if (opts.safeStars && !opts.isMini) {
          Ludo.Particles.drawSafeZoneAmbientShimmer(ctx, cc, m.cellSize, opts.phaseRad || 0, epId, i * 0.4);
        }
        drawStar(ctx, cc.x, cc.y, m.cellSize * 0.34, '#FFCA28', '#5D4037', Math.max(0.7, m.cellSize * 0.04));
      }
    }

    Sq.orderedColors.forEach(color => {
      const colHex = Ludo.Themes.PLAYER_COLORS[color].color;
      for (let s = 0; s < Sq.HOME_COLUMN_LENGTH; s++) {
        const gc = Sq.homeColumnCell(color, s);
        const tl = Sq.getGridCellTopLeft(m, gc.col, gc.row);
        ctx.fillStyle = colHex;
        ctx.fillRect(tl.x, tl.y, m.cellSize, m.cellSize);
        ctx.strokeStyle = pal.border;
        ctx.lineWidth = Math.max(0.8, m.cellSize * 0.04);
        ctx.strokeRect(tl.x, tl.y, m.cellSize, m.cellSize);
      }
      if (opts.lockedColors && opts.lockedColors.has(color)) {
        const first = Sq.homeColumnCell(color, 0);
        const cc = Sq.getGridCellCenter(m, first.col, first.row);
        drawPadlock(ctx, cc.x, cc.y, m.cellSize * 0.44);
      }
    });

    const yardSize = m.cellSize * 6;
    Sq.orderedColors.forEach(color => {
      const tl = Sq.getYardTopLeft(m, color);
      const colHex = Ludo.Themes.PLAYER_COLORS[color].color;
      const isActive = !opts.activeColors || opts.activeColors.has(color);
      ctx.fillStyle = isActive ? colHex : hexToRgba(colHex, 0.38);
      ctx.fillRect(tl.x, tl.y, yardSize, yardSize);
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = Math.max(1.2, m.cellSize * 0.06);
      ctx.strokeRect(tl.x, tl.y, yardSize, yardSize);

      const trayPad = m.cellSize * 0.75;
      ctx.fillStyle = pal.tray;
      ctx.beginPath();
      ctx.roundRect(tl.x + trayPad, tl.y + trayPad, yardSize - trayPad * 2, yardSize - trayPad * 2, m.cellSize * 0.55);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(colHex, 0.7);
      ctx.lineWidth = Math.max(1, m.cellSize * 0.05);
      ctx.stroke();

      for (let s = 0; s < 4; s++) {
        const sc = Sq.getYardSlotCenter(m, color, s);
        ctx.beginPath();
        ctx.arc(sc.x, sc.y, m.cellSize * 0.50, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(colHex, 0.22);
        ctx.fill();
        ctx.strokeStyle = colHex;
        ctx.lineWidth = Math.max(1, m.cellSize * 0.045);
        ctx.stroke();
      }
    });

    Sq.orderedColors.forEach(color => {
      const pts = Sq.getCenterTriangle(m, color);
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[1].x, pts[1].y);
      ctx.lineTo(pts[2].x, pts[2].y);
      ctx.closePath();
      ctx.fillStyle = Ludo.Themes.PLAYER_COLORS[color].color;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = Math.max(1, m.cellSize * 0.05);
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.arc(m.center.x, m.center.y, m.cellSize * 0.52, 0, Math.PI * 2);
    ctx.fillStyle = '#3E2707';
    ctx.fill();
    ctx.strokeStyle = pal.trim;
    ctx.lineWidth = Math.max(1.2, m.cellSize * 0.06);
    ctx.stroke();
    drawStar(ctx, m.center.x, m.center.y, m.cellSize * 0.38, '#FFD54F', '#5D3A08', 1);

    ctx.restore();
    return m;
  }

  // ==================== 6-PLAYER HEXAGONAL BOARD DRAW ====================
  function drawHexBoardBase(ctx, w, h, opts) {
    const Hx = Ludo.Geometry.Hex;
    const m = Hx.createMetrics(w, h);
    const pal = Ludo.Themes.getBoardPalette(opts.boardThemeId);
    const epId = opts.effectThemeId || 'effect_gold_trail';

    ctx.save();

    const outerVerts = Hx.getOuterHexagonVertices(m);
    const frameScale = 1.045;
    ctx.beginPath();
    outerVerts.forEach((v, idx) => {
      const fx = m.center.x + (v.x - m.center.x) * frameScale;
      const fy = m.center.y + (v.y - m.center.y) * frameScale;
      if (idx === 0) ctx.moveTo(fx, fy);
      else ctx.lineTo(fx, fy);
    });
    ctx.closePath();
    ctx.fillStyle = pal.frame;
    ctx.fill();
    ctx.strokeStyle = pal.trim;
    ctx.lineWidth = Math.max(2, m.cellSize * 0.14);
    ctx.stroke();

    for (let arm = 0; arm < 6; arm++) {
      const color = Hx.getColorForArm(arm);
      const colHex = Ludo.Themes.PLAYER_COLORS[color].color;
      const isActive = !opts.activeColors || opts.activeColors.has(color);
      const poly = Hx.getYardPolygon(m, arm);

      ctx.beginPath();
      poly.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fillStyle = isActive ? colHex : hexToRgba(colHex, 0.42);
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = Math.max(1, m.cellSize * 0.06);
      ctx.stroke();

      const bc = Hx.getYardBoxCenter(m, arm);
      const bs = Hx.getYardBoxSize(m);
      const phi = Hx.yardAngleRad(arm);
      ctx.save();
      ctx.translate(bc.x, bc.y);
      ctx.rotate(phi);
      ctx.beginPath();
      ctx.roundRect(-bs / 2, -bs / 2, bs, bs, m.cellSize * 0.35);
      ctx.fillStyle = pal.tray;
      ctx.fill();
      ctx.strokeStyle = hexToRgba(colHex, 0.75);
      ctx.lineWidth = Math.max(1, m.cellSize * 0.055);
      ctx.stroke();
      ctx.restore();

      for (let s = 0; s < 4; s++) {
        const sc = Hx.getYardSlotCenter(m, arm, s);
        ctx.beginPath();
        ctx.arc(sc.x, sc.y, m.cellSize * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(colHex, 0.24);
        ctx.fill();
        ctx.strokeStyle = colHex;
        ctx.lineWidth = Math.max(0.8, m.cellSize * 0.045);
        ctx.stroke();
      }
    }

    for (let arm = 0; arm < 6; arm++) {
      const color = Hx.getColorForArm(arm);
      const colHex = Ludo.Themes.PLAYER_COLORS[color].color;
      const u = Hx.armOutwardVec(arm);

      for (let row = 0; row < 6; row++) {
        for (let col = -1; col <= 1; col++) {
          const corners = Hx.getCellCorners(m, arm, row, col);
          const cc = Hx.getCellCenter(m, arm, row, col);
          let fill = pal.cell;
          const isHomeCol = (col === 0 && row >= 1);
          const isStart = (col === 1 && row === 1);
          const isStar = (col === -1 && row === 2);

          if (isHomeCol || isStart) fill = colHex;
          else if (isStar) fill = hexToRgba(pal.glow, 0.28);

          ctx.beginPath();
          corners.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
          ctx.closePath();
          ctx.fillStyle = fill;
          ctx.fill();
          ctx.strokeStyle = pal.border;
          ctx.lineWidth = Math.max(0.7, m.cellSize * 0.04);
          ctx.stroke();

          if (isStart) {
            drawDirectionArrow(ctx, cc, u.x, u.y, m.cellSize * 0.65, '#FFFFFF');
          } else if (col === 0 && row === 0) {
            drawDirectionArrow(ctx, cc, -u.x, -u.y, m.cellSize * 0.56, colHex);
          } else if (isStar) {
            if (opts.safeStars && !opts.isMini) {
              Ludo.Particles.drawSafeZoneAmbientShimmer(ctx, cc, m.cellSize, opts.phaseRad || 0, epId, arm * 0.9);
            }
            drawStar(ctx, cc.x, cc.y, m.cellSize * 0.34, '#FFCA28', '#5D4037', Math.max(0.6, m.cellSize * 0.04));
          }
        }
      }

      if (opts.lockedColors && opts.lockedColors.has(color)) {
        const lockPt = Hx.getCellCenter(m, arm, 1, 0);
        drawPadlock(ctx, lockPt.x, lockPt.y, m.cellSize * 0.44);
      }
    }

    for (let arm = 0; arm < 6; arm++) {
      const color = Hx.getColorForArm(arm);
      const colHex = Ludo.Themes.PLAYER_COLORS[color].color;
      const tri = Hx.getCenterFinishTriangle(m, arm);
      ctx.beginPath();
      ctx.moveTo(tri[0].x, tri[0].y);
      ctx.lineTo(tri[1].x, tri[1].y);
      ctx.lineTo(tri[2].x, tri[2].y);
      ctx.closePath();
      ctx.fillStyle = colHex;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = Math.max(0.9, m.cellSize * 0.05);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(m.center.x, m.center.y, m.cellSize * 0.66, 0, Math.PI * 2);
    ctx.fillStyle = '#3E2707';
    ctx.fill();
    ctx.strokeStyle = pal.trim;
    ctx.lineWidth = Math.max(1.2, m.cellSize * 0.065);
    ctx.stroke();
    drawStar(ctx, m.center.x, m.center.y, m.cellSize * 0.46, '#FFD54F', '#5D3A08', 1);

    ctx.restore();
    return m;
  }

  // ==================== DICE CANVAS RENDERER ====================
  function drawDiceCanvas(canvas, value, diceSkinId, accentColor, isRolling) {
    if (!canvas) return;
    const dpr = global.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(40, rect.width || canvas.width || 56);
    const cssH = Math.max(40, rect.height || canvas.height || 56);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    const skin = Ludo.Themes.getDiceSkin(diceSkinId);
    const size = Math.min(cssW, cssH);
    const pad = size * 0.06;
    const side = size - pad * 2;
    const x = (cssW - side) / 2;
    const y = (cssH - side) / 2;

    const grad = ctx.createLinearGradient(x, y, x + side, y + side);
    grad.addColorStop(0, skin.bg);
    grad.addColorStop(1, skin.bg);

    ctx.beginPath();
    ctx.roundRect(x, y, side, side, side * 0.22);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = isRolling && accentColor ? accentColor : skin.rim;
    ctx.lineWidth = Math.max(2, side * 0.055);
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(x + side * 0.07, y + side * 0.07, side * 0.86, side * 0.86, side * 0.16);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const pipsMap = {
      1: [[0.5, 0.5]],
      2: [[0.28, 0.28], [0.72, 0.72]],
      3: [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]],
      4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
      5: [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]],
      6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
    };

    const face = value >= 1 && value <= 6 ? value : 6;
    const pipR = side * (face === 1 ? 0.125 : 0.092);
    pipsMap[face].forEach(pt => {
      ctx.beginPath();
      ctx.arc(x + pt[0] * side, y + pt[1] * side, pipR, 0, Math.PI * 2);
      ctx.fillStyle = skin.pip;
      ctx.fill();
    });
  }

  // ==================== MINI & SHOP PREVIEWS ====================
  function drawMiniSquareBoard(canvas, boardThemeId, tokenThemeId, activeColors) {
    if (!canvas) return;
    const dpr = global.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(70, rect.width || canvas.width || 120);
    const h = Math.max(70, rect.height || canvas.height || 120);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const m = drawSquareBoardBase(ctx, w, h, {
      boardThemeId,
      activeColors: activeColors || new Set(['RED', 'GREEN', 'YELLOW', 'BLUE']),
      isMini: true,
      safeStars: true
    });
    const Sq = Ludo.Geometry.Square;
    Sq.orderedColors.forEach(c => {
      if (activeColors && !activeColors.has(c)) return;
      const pt = Sq.getYardSlotCenter(m, c, 0);
      const pt2 = Sq.getYardSlotCenter(m, c, 3);
      const hex = Ludo.Themes.PLAYER_COLORS[c].color;
      drawThemedToken(ctx, pt.x, pt.y, m.cellSize * 0.38, hex, tokenThemeId || 'token_classic', false, 0, 'effect_gold_trail');
      drawThemedToken(ctx, pt2.x, pt2.y, m.cellSize * 0.38, hex, tokenThemeId || 'token_classic', false, 0, 'effect_gold_trail');
    });
  }

  function drawMiniHexBoard(canvas, boardThemeId, tokenThemeId, activeColors) {
    if (!canvas) return;
    const dpr = global.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(70, rect.width || canvas.width || 120);
    const h = Math.max(70, rect.height || canvas.height || 120);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const m = drawHexBoardBase(ctx, w, h, {
      boardThemeId,
      activeColors: activeColors || new Set(Ludo.Geometry.Hex.orderedColors),
      isMini: true,
      safeStars: true
    });
    const Hx = Ludo.Geometry.Hex;
    Hx.orderedColors.forEach((c, arm) => {
      if (activeColors && !activeColors.has(c)) return;
      const pt = Hx.getYardSlotCenter(m, arm, 0);
      const hex = Ludo.Themes.PLAYER_COLORS[c].color;
      drawThemedToken(ctx, pt.x, pt.y, m.cellSize * 0.25, hex, tokenThemeId || 'token_classic', false, 0, 'effect_gold_trail');
    });
  }

  function drawShopItemPreview(canvas, item, themePrefs) {
    if (!canvas || !item) return;
    const dpr = global.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(90, rect.width || 160);
    const h = Math.max(70, rect.height || 90);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (item.type === 'BOARD') {
      const bgId = Ludo.Themes.pairedBackgroundForBoard(item.id);
      const bg = Ludo.Themes.getBgPalette(bgId);
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, bg.grad[0]);
      g.addColorStop(0.55, bg.grad[1]);
      g.addColorStop(1, bg.grad[2]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      const s = Math.min(w, h) * 0.92;
      ctx.translate((w - s) / 2, (h - s) / 2);
      drawHexBoardBase(ctx, s, s, {
        boardThemeId: item.id,
        isMini: true,
        safeStars: true
      });
      ctx.restore();
    } else if (item.type === 'TOKEN') {
      const cols = ['#E53935', '#1E88E5', '#F5B400', '#2E9E49'];
      const r = Math.min(w / 7.5, h * 0.28);
      const gap = r * 2.25;
      const startX = w / 2 - (gap * 1.5);
      cols.forEach((c, idx) => {
        drawThemedToken(ctx, startX + idx * gap, h / 2, r, c, item.id, idx === 0, 0.7, themePrefs.effectThemeId);
      });
    } else if (item.type === 'DICE') {
      const s = Math.min(h * 0.78, w * 0.36);
      const skin = Ludo.Themes.getDiceSkin(item.id);
      const drawSingle = function (dx, dy, val, rot) {
        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.roundRect(-s / 2, -s / 2, s, s, s * 0.22);
        ctx.fillStyle = skin.bg;
        ctx.fill();
        ctx.strokeStyle = skin.rim;
        ctx.lineWidth = Math.max(1.8, s * 0.06);
        ctx.stroke();
        const pips = val === 6
          ? [[-0.22, -0.26], [0.22, -0.26], [-0.22, 0], [0.22, 0], [-0.22, 0.26], [0.22, 0.26]]
          : [[-0.22, -0.22], [0.22, -0.22], [0, 0], [-0.22, 0.22], [0.22, 0.22]];
        pips.forEach(p => {
          ctx.beginPath();
          ctx.arc(p[0] * s, p[1] * s, s * 0.09, 0, Math.PI * 2);
          ctx.fillStyle = skin.pip;
          ctx.fill();
        });
        ctx.restore();
      };
      drawSingle(w * 0.36, h * 0.52, 6, -0.14);
      drawSingle(w * 0.64, h * 0.50, 5, 0.14);
    } else if (item.type === 'EFFECT') {
      const ep = Ludo.Themes.getEffectPalette(item.id);
      const r = Math.min(w, h) * 0.36;
      const cx = w / 2, cy = h / 2;
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 1.3);
      rg.addColorStop(0, hexToRgba(ep.primary, 0.48));
      rg.addColorStop(1, hexToRgba(ep.primary, 0));
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.3, 0, Math.PI * 2);
      ctx.fillStyle = rg;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.85, 0, Math.PI * 2);
      ctx.strokeStyle = ep.primary;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle = ep.secondary;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        drawStar(ctx, cx + r * 0.92 * Math.cos(ang), cy + r * 0.92 * Math.sin(ang), r * 0.17, i % 2 === 0 ? ep.spark : ep.primary);
      }
      drawStar(ctx, cx, cy, r * 0.32, ep.spark, ep.primary, 1.2);
    }
  }

  function drawLivePreviewScene(canvas, item, basePrefs, isHex, phaseRad) {
    if (!canvas || !item) return;
    const dpr = global.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(220, rect.width || 380);
    const h = Math.max(160, rect.height || 230);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const previewBoardId = item.type === 'BOARD' ? item.id : basePrefs.boardThemeId;
    const previewTokenId = item.type === 'TOKEN' ? item.id : basePrefs.tokenThemeId;
    const previewDiceId = item.type === 'DICE' ? item.id : basePrefs.diceThemeId;
    const previewEffectId = item.type === 'EFFECT' ? item.id : basePrefs.effectThemeId;
    const bg = Ludo.Themes.getBgPalette(Ludo.Themes.pairedBackgroundForBoard(previewBoardId));

    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, bg.grad[0]);
    g.addColorStop(0.55, bg.grad[1]);
    g.addColorStop(1, bg.grad[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 12; i++) {
      const sx = ((i * 73 + 29) % 100) * 0.01 * w;
      const sy = ((i * 53 + 17) % 100) * 0.01 * h;
      const twinkle = 0.25 + 0.45 * Math.sin(phaseRad * 1.4 + i);
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(bg.spark, Math.max(0.08, twinkle));
      ctx.fill();
    }

    const boardSide = Math.min(w * 0.72, h * 0.9);
    const bx = (w - boardSide) / 2 - w * 0.08;
    const by = (h - boardSide) / 2;

    ctx.save();
    ctx.translate(bx, by);
    if (isHex) {
      const m = drawHexBoardBase(ctx, boardSide, boardSide, {
        boardThemeId: previewBoardId,
        effectThemeId: previewEffectId,
        phaseRad,
        safeStars: true
      });
      const Hx = Ludo.Geometry.Hex;
      ['RED', 'BLUE', 'YELLOW', 'PURPLE', 'GREEN', 'ORANGE'].forEach((col, arm) => {
        const pt = Hx.getCellCenter(m, arm, 1, 1);
        drawThemedToken(ctx, pt.x, pt.y, m.cellSize * 0.36, Ludo.Themes.PLAYER_COLORS[col].color, previewTokenId, arm === 0, 0.5 + 0.5 * Math.sin(phaseRad * 2), previewEffectId);
      });
    } else {
      const m = drawSquareBoardBase(ctx, boardSide, boardSide, {
        boardThemeId: previewBoardId,
        effectThemeId: previewEffectId,
        phaseRad,
        safeStars: true
      });
      const Sq = Ludo.Geometry.Square;
      Sq.orderedColors.forEach((col, idx) => {
        const sc = Sq.getYardSlotCenter(m, col, 0);
        const startC = Sq.trackIndexToGridCell(Sq.getStartTrackIndex(col));
        const stPt = Sq.getGridCellCenter(m, startC.col, startC.row);
        const hex = Ludo.Themes.PLAYER_COLORS[col].color;
        drawThemedToken(ctx, sc.x, sc.y, m.cellSize * 0.38, hex, previewTokenId, false, 0, previewEffectId);
        drawThemedToken(ctx, stPt.x, stPt.y, m.cellSize * 0.38, hex, previewTokenId, idx === 0, 0.5 + 0.5 * Math.sin(phaseRad * 2), previewEffectId);
      });
    }
    ctx.restore();

    const rightX = bx + boardSide + (w - (bx + boardSide)) * 0.5;
    const diceS = Math.min(54, h * 0.28);
    const skin = Ludo.Themes.getDiceSkin(previewDiceId);
    const dy = h * 0.38;
    ctx.save();
    ctx.translate(rightX, dy);
    ctx.beginPath();
    ctx.roundRect(-diceS / 2, -diceS / 2, diceS, diceS, diceS * 0.22);
    ctx.fillStyle = skin.bg;
    ctx.fill();
    ctx.strokeStyle = skin.rim;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    [[-0.22, -0.26], [0.22, -0.26], [-0.22, 0], [0.22, 0], [-0.22, 0.26], [0.22, 0.26]].forEach(p => {
      ctx.beginPath();
      ctx.arc(p[0] * diceS, p[1] * diceS, diceS * 0.09, 0, Math.PI * 2);
      ctx.fillStyle = skin.pip;
      ctx.fill();
    });
    ctx.restore();

    const ep = Ludo.Themes.getEffectPalette(previewEffectId);
    const pulse = 0.5 + 0.5 * Math.sin(phaseRad * 2.4);
    ctx.beginPath();
    ctx.arc(rightX, h * 0.72, 18 + pulse * 6, 0, Math.PI * 2);
    ctx.strokeStyle = ep.primary;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    drawStar(ctx, rightX, h * 0.72, 10, ep.spark, ep.secondary, 1);
  }

  // ==================== INTERACTIVE LIVE GAME BOARD RENDERER ====================
  let canvasEl = null;
  let rafId = null;
  let currentSnapshot = null;
  let animPositions = {};
  let lastLogicalPos = {};
  let moveTrails = [];
  let captureBursts = [];
  let safeBursts = [];
  let unlockBursts = [];
  let floatingBadges = [];
  let clickableTokens = [];
  let clickableDice = null;

  function drawPlayerHomeDice(ctx, center, baseSize, opts) {
    const pColor = Ludo.Themes.PLAYER_COLORS[opts.playerColor] || Ludo.Themes.PLAYER_COLORS.RED;
    const skin = Ludo.Themes.getDiceSkin(opts.diceSkinId);
    const scale = opts.isRolling ? 1.18 : (opts.canTap ? (1.08 + 0.06 * opts.pulseT) : (opts.isActive ? 1.06 : 0.86));
    const side = baseSize * scale;
    const alpha = opts.isActive ? 1.0 : 0.42;
    const auraCoreColor = opts.isRolledSix ? '#FFD54F' : pColor.color;
    const ringAccentColor = opts.isRolledSix ? '#FFEA00' : (opts.canTap ? '#FFE082' : pColor.light);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(center.x, center.y);

    if (opts.isActive) {
      const pulseActive = opts.canTap || opts.isRolledSix || opts.isRolling;
      const auraR = side * (pulseActive ? (1.16 + 0.14 * opts.pulseT) : 1.06);
      const auraAlpha = opts.isRolledSix
        ? (0.68 + 0.24 * opts.pulseT)
        : (pulseActive ? (0.52 + 0.28 * opts.pulseT) : 0.42);
      const rg = ctx.createRadialGradient(0, 0, side * 0.16, 0, 0, auraR);
      rg.addColorStop(0, hexToRgba(auraCoreColor, auraAlpha));
      rg.addColorStop(0.58, hexToRgba(auraCoreColor, auraAlpha * 0.45));
      rg.addColorStop(1, hexToRgba(auraCoreColor, 0));
      ctx.beginPath();
      ctx.arc(0, 0, auraR, 0, Math.PI * 2);
      ctx.fillStyle = rg;
      ctx.fill();

      const ringSide = side * (pulseActive ? (1.18 + 0.10 * opts.pulseT) : 1.10);
      const ringAlpha = pulseActive ? (0.70 + 0.28 * opts.pulseT) : 0.62;
      ctx.beginPath();
      ctx.roundRect(-ringSide / 2, -ringSide / 2, ringSide, ringSide, ringSide * 0.26);
      ctx.strokeStyle = hexToRgba(auraCoreColor, ringAlpha);
      ctx.lineWidth = Math.max(2.2, side * 0.085);
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(-ringSide / 2, -ringSide / 2, ringSide, ringSide, ringSide * 0.26);
      ctx.strokeStyle = hexToRgba(ringAccentColor, ringAlpha * 0.92);
      ctx.lineWidth = Math.max(1.1, side * 0.038);
      ctx.stroke();
    }

    if (opts.isRolling) {
      ctx.rotate(Math.sin(opts.nowMs * 0.036) * 0.30);
    }

    // Drop shadow
    ctx.beginPath();
    ctx.roundRect(-side / 2, -side / 2 + side * 0.08, side, side, side * 0.24);
    ctx.fillStyle = opts.isActive ? 'rgba(0,0,0,0.48)' : 'rgba(0,0,0,0.20)';
    ctx.fill();

    // Dice body
    const bodyGrad = ctx.createLinearGradient(-side / 2, -side / 2, side / 2, side / 2);
    bodyGrad.addColorStop(0, skin.bg);
    bodyGrad.addColorStop(1, skin.bg);
    ctx.beginPath();
    ctx.roundRect(-side / 2, -side / 2, side, side, side * 0.24);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.strokeStyle = opts.isRolledSix ? '#FFEA00' : (opts.isActive ? auraCoreColor : pColor.dark);
    ctx.lineWidth = opts.isActive ? Math.max(2.4, side * 0.095) : Math.max(1, side * 0.045);
    ctx.stroke();

    // Inner specular highlight
    ctx.beginPath();
    ctx.roundRect(-side * 0.41, -side * 0.41, side * 0.82, side * 0.82, side * 0.18);
    ctx.strokeStyle = opts.isActive ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const pipsMap = {
      1: [[0, 0]],
      2: [[-0.22, -0.22], [0.22, 0.22]],
      3: [[-0.22, -0.22], [0, 0], [0.22, 0.22]],
      4: [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]],
      5: [[-0.22, -0.22], [0.22, -0.22], [0, 0], [-0.22, 0.22], [0.22, 0.22]],
      6: [[-0.22, -0.26], [0.22, -0.26], [-0.22, 0], [0.22, 0], [-0.22, 0.26], [0.22, 0.26]]
    };

    const face = opts.isRolling ? opts.rollingFace : opts.displayValue;
    if (face >= 1 && face <= 6) {
      const pipR = side * (face === 1 ? 0.125 : 0.09);
      pipsMap[face].forEach(pt => {
        ctx.beginPath();
        ctx.arc(pt[0] * side, pt[1] * side, pipR, 0, Math.PI * 2);
        ctx.fillStyle = skin.pip;
        ctx.fill();
      });
    } else {
      // Neutral dice face before a player's first roll
      ctx.beginPath();
      ctx.arc(0, 0, side * 0.16, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba(skin.pip, 0.45);
      ctx.lineWidth = Math.max(1.2, side * 0.06);
      ctx.stroke();
    }

    ctx.restore();
  }

  function computeLogicalPoint(m, boardType, token) {
    return boardType === 'FOUR_PLAYER_SQUARE'
      ? Ludo.Geometry.Square.getTokenCenter(m, token)
      : Ludo.Geometry.Hex.getTokenCenter(m, token);
  }

  function renderGameFrame(nowMs) {
    if (!canvasEl || !currentSnapshot) return;
    const dpr = global.devicePixelRatio || 1;
    const rect = canvasEl.getBoundingClientRect();
    const w = Math.max(100, rect.width);
    const h = Math.max(100, rect.height);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvasEl.width !== targetW || canvasEl.height !== targetH) {
      canvasEl.width = targetW;
      canvasEl.height = targetH;
    }

    const ctx = canvasEl.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const snap = currentSnapshot;
    const phaseRad = (nowMs % 4000) / 4000 * Math.PI * 2;
    const pulseT = 0.5 + 0.5 * Math.sin((nowMs % 900) / 900 * Math.PI * 2);

    const activeColors = new Set(snap.players.map(p => p.color));
    const lockedColors = new Set();
    snap.players.forEach(p => {
      const locked = (snap.gameMode === 'MASTER' || (snap.rules && snap.rules.killToEnter)) && !p.hasCapturedOpponent;
      if (locked) lockedColors.add(p.color);
    });

    const boardOpts = {
      boardThemeId: snap.themePrefs.boardThemeId,
      effectThemeId: snap.themePrefs.effectThemeId,
      activeColors,
      lockedColors,
      safeStars: !!(snap.rules && snap.rules.safeStars),
      phaseRad,
      isMini: false
    };

    const m = snap.boardType === 'FOUR_PLAYER_SQUARE'
      ? drawSquareBoardBase(ctx, w, h, boardOpts)
      : drawHexBoardBase(ctx, w, h, boardOpts);

    moveTrails = moveTrails.filter(p => (nowMs - p.createdAtMs) < p.durationMs);
    Ludo.Particles.drawMoveTrailParticles(ctx, moveTrails, nowMs, m.cellSize);

    const cellGroups = {};
    const allTokens = [];
    snap.players.forEach(p => {
      p.tokens.forEach(t => {
        allTokens.push({ player: p, token: t });
        if (t.position >= 0 && t.position < 999) {
          const gk = t.position >= 100 ? `${p.color}_${t.position}` : `T_${t.position}`;
          if (!cellGroups[gk]) cellGroups[gk] = [];
          cellGroups[gk].push(t);
        }
      });
    });

    const legalSet = new Set(snap.legalMoves || []);
    const newHitTargets = [];

    const orderedDraw = allTokens.slice().sort((a, b) => {
      const aAct = a.player.color === snap.activeColor ? 1 : 0;
      const bAct = b.player.color === snap.activeColor ? 1 : 0;
      return aAct - bAct;
    });

    const isSquare = snap.boardType === 'FOUR_PLAYER_SQUARE';
    const baseTokenR = m.cellSize * (isSquare ? 0.36 : 0.34);

    orderedDraw.forEach(({ player, token }) => {
      const target = computeLogicalPoint(m, snap.boardType, token);
      const prevLogical = lastLogicalPos[token.id];
      const isLegal = legalSet.has(token.id) && player.color === snap.activeColor;

      let clusterOffsetX = 0;
      let clusterOffsetY = 0;
      let radiusScale = 1.0;

      if (token.position >= 0 && token.position < 999) {
        const gk = token.position >= 100 ? `${player.color}_${token.position}` : `T_${token.position}`;
        const grp = cellGroups[gk] || [];
        if (grp.length > 1) {
          const idx = grp.findIndex(x => x.id === token.id);
          const ang = (idx * 2 * Math.PI) / grp.length;
          const off = m.cellSize * 0.22;
          clusterOffsetX = Math.cos(ang) * off;
          clusterOffsetY = Math.sin(ang) * off;
          radiusScale = 0.78;
        }
      } else if (token.position === -1 && !isSquare) {
        radiusScale = isLegal ? 0.76 : 0.66;
      } else if (token.position === 999) {
        radiusScale = 0.7;
      }

      const destX = target.x + clusterOffsetX;
      const destY = target.y + clusterOffsetY;

      let cur = animPositions[token.id];
      if (!cur) {
        cur = { x: destX, y: destY };
        animPositions[token.id] = cur;
      } else {
        if (prevLogical !== undefined && prevLogical !== token.position) {
          const colorHex = Ludo.Themes.PLAYER_COLORS[player.color].color;
          const trails = Ludo.Particles.spawnTokenMoveParticles(
            cur,
            { x: destX, y: destY },
            m.cellSize,
            colorHex,
            snap.themePrefs.effectThemeId,
            nowMs,
            token.position === 999
          );
          moveTrails.push.apply(moveTrails, trails);
        }
        cur.x += (destX - cur.x) * 0.34;
        cur.y += (destY - cur.y) * 0.34;
        if (Math.hypot(destX - cur.x, destY - cur.y) < 0.4) {
          cur.x = destX;
          cur.y = destY;
        }
      }
      lastLogicalPos[token.id] = token.position;

      const r = baseTokenR * radiusScale * (isLegal ? (1.08 + 0.08 * pulseT) : 1.0);
      const colorHex = Ludo.Themes.PLAYER_COLORS[player.color].color;

      drawThemedToken(ctx, cur.x, cur.y, r, colorHex, snap.themePrefs.tokenThemeId, isLegal, pulseT, snap.themePrefs.effectThemeId);

      if (isLegal) {
        newHitTargets.push({ tokenId: token.id, x: cur.x, y: cur.y, r: Math.max(r * 1.45, 22) });
      }
    });

    clickableTokens = newHitTargets;

    safeBursts = safeBursts.filter(b => (nowMs - b.createdAtMs) < b.durationMs);
    safeBursts.forEach(b => {
      const prog = (nowMs - b.createdAtMs) / b.durationMs;
      const pt = computeLogicalPoint(m, snap.boardType, { playerColor: b.color, position: b.pos, tokenIndex: 0 });
      Ludo.Particles.drawSafeZoneLandingBurst(ctx, pt, m.cellSize, prog, Ludo.Themes.PLAYER_COLORS[b.color].color, snap.themePrefs.effectThemeId);
    });

    unlockBursts = unlockBursts.filter(b => (nowMs - b.createdAtMs) < b.durationMs);
    unlockBursts.forEach(b => {
      const prog = (nowMs - b.createdAtMs) / b.durationMs;
      const pt = computeLogicalPoint(m, snap.boardType, { playerColor: b.color, position: 100, tokenIndex: 0 });
      Ludo.Particles.drawUnlockBurst(ctx, pt, m.cellSize, prog, Ludo.Themes.PLAYER_COLORS[b.color].color, snap.themePrefs.effectThemeId);
    });

    captureBursts = captureBursts.filter(b => (nowMs - b.createdAtMs) < b.durationMs);
    captureBursts.forEach(b => {
      const prog = (nowMs - b.createdAtMs) / b.durationMs;
      const burstPt = computeLogicalPoint(m, snap.boardType, { playerColor: b.attackerColor, position: b.pos, tokenIndex: 0 });
      const victimTargets = b.victimColors.map((vc, idx) => ({
        color: vc,
        target: computeLogicalPoint(m, snap.boardType, { playerColor: vc, position: -1, tokenIndex: idx % 4 })
      }));
      Ludo.Particles.drawCaptureParticleBurst(
        ctx,
        burstPt,
        victimTargets,
        m.cellSize,
        prog,
        Ludo.Themes.PLAYER_COLORS[b.attackerColor].color,
        snap.themePrefs.effectThemeId
      );
    });

    floatingBadges = floatingBadges.filter(f => (nowMs - f.createdAtMs) < f.durationMs);
    floatingBadges.forEach(f => {
      const prog = (nowMs - f.createdAtMs) / f.durationMs;
      const pt = computeLogicalPoint(m, snap.boardType, { playerColor: f.color, position: f.pos, tokenIndex: 0 });
      const fy = pt.y - m.cellSize * (0.6 + prog * 1.4);
      const alpha = Math.max(0, 1 - prog);
      ctx.save();
      ctx.font = `900 ${Math.round(Math.max(12, m.cellSize * 0.55))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = `rgba(0,0,0,${alpha * 0.85})`;
      ctx.strokeText(f.text, pt.x, fy);
      ctx.fillStyle = hexToRgba(f.textColor || '#FFD54F', alpha);
      ctx.fillText(f.text, pt.x, fy);
      ctx.restore();
    });

    // Draw individual dice inside each participating player's home area
    let nextClickableDice = null;
    const sqGeom = Ludo.Geometry.Square;
    const hxGeom = Ludo.Geometry.Hex;
    const dSize = isSquare ? sqGeom.getYardDiceSize(m) : hxGeom.getYardDiceSize(m);
    const lastMap = snap.playerLastDice || {};
    snap.players.forEach(p => {
      const center = isSquare
        ? sqGeom.getYardDiceCenter(m, p.color)
        : hxGeom.getYardDiceCenter(m, hxGeom.getArmIndex(p.color));
      const isAct = !snap.winner && p.color === snap.activeColor;
      const isPlayerRolling = isAct && !!snap.isRolling;
      const canTap = isAct && p.type === 'HUMAN' && !snap.hasRolled && !snap.isRolling && !snap.isAnimatingMove && !snap.winner;
      const lastVal = lastMap[p.color] || 0;
      const dispVal = isPlayerRolling
        ? (snap.rollingFakeFace || 1)
        : ((isAct && snap.hasRolled && snap.diceValue > 0) ? snap.diceValue : lastVal);
      const isSix = isAct && !isPlayerRolling && snap.hasRolled && snap.diceValue === 6;

      drawPlayerHomeDice(ctx, center, dSize, {
        playerColor: p.color,
        diceSkinId: snap.themePrefs.diceThemeId,
        displayValue: dispVal,
        rollingFace: snap.rollingFakeFace || 1,
        isActive: isAct,
        canTap: canTap,
        isRolling: isPlayerRolling,
        isRolledSix: isSix,
        pulseT: pulseT,
        nowMs: nowMs
      });

      if (canTap) {
        nextClickableDice = {
          color: p.color,
          x: center.x,
          y: center.y,
          r: Math.max(dSize * 0.72, 24)
        };
      }
    });
    clickableDice = nextClickableDice;
  }

  function loop(ts) {
    renderGameFrame(ts);
    rafId = global.requestAnimationFrame(loop);
  }

  const BoardRenderer = {
    attachCanvas: function (el) {
      canvasEl = el;
      this.start();
    },
    start: function () {
      if (!rafId) {
        rafId = global.requestAnimationFrame(loop);
      }
    },
    stop: function () {
      if (rafId) {
        global.cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    resetAnimations: function () {
      animPositions = {};
      lastLogicalPos = {};
      moveTrails = [];
      captureBursts = [];
      safeBursts = [];
      unlockBursts = [];
      floatingBadges = [];
      clickableTokens = [];
      clickableDice = null;
    },
    setSnapshot: function (snap) {
      currentSnapshot = snap;
    },
    triggerCaptureFx: function (attackerColor, victimColors, trackPos, coinBonus) {
      const now = performance.now();
      captureBursts.push({
        attackerColor,
        victimColors: victimColors.slice(),
        pos: trackPos,
        createdAtMs: now,
        durationMs: 900
      });
      if (coinBonus > 0) {
        floatingBadges.push({
          color: attackerColor,
          pos: trackPos,
          text: `+${coinBonus}`,
          textColor: '#FFD54F',
          createdAtMs: now,
          durationMs: 1100
        });
      }
    },
    triggerSafeZoneFx: function (color, trackPos) {
      safeBursts.push({
        color,
        pos: trackPos,
        createdAtMs: performance.now(),
        durationMs: 700
      });
    },
    triggerUnlockFx: function (color) {
      const now = performance.now();
      unlockBursts.push({
        color,
        createdAtMs: now,
        durationMs: 880
      });
      floatingBadges.push({
        color,
        pos: 100,
        text: 'UNLOCKED!',
        textColor: '#69F0AE',
        createdAtMs: now,
        durationMs: 1300
      });
    },
    hitTestToken: function (clientX, clientY) {
      if (!canvasEl || !clickableTokens.length) return null;
      const rect = canvasEl.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let best = null;
      let bestDist = Infinity;
      clickableTokens.forEach(t => {
        const d = Math.hypot(x - t.x, y - t.y);
        if (d <= t.r && d < bestDist) {
          bestDist = d;
          best = t.tokenId;
        }
      });
      return best;
    },
    hitTestDice: function (clientX, clientY) {
      if (!canvasEl || !clickableDice) return null;
      const rect = canvasEl.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const d = Math.hypot(x - clickableDice.x, y - clickableDice.y);
      return d <= clickableDice.r ? clickableDice.color : null;
    },
    drawMiniSquareBoard,
    drawMiniHexBoard,
    drawDiceCanvas,
    drawShopItemPreview,
    drawLivePreviewScene
  };

  Ludo.BoardRenderer = BoardRenderer;
})(window);

// ==================== victory.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  let rafId = null;
  let canvas = null;
  let stars = [];
  let confetti = [];
  let fireworks = [];
  let startTime = 0;

  function formatDuration(seconds) {
    const s = Math.max(0, Math.floor(seconds || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function initParticles(w, h, accentColor) {
    const palette = ['#FFD54F', '#FF4081', '#00E5FF', '#69F0AE', '#FF7043', '#E040FB', accentColor || '#FFD54F'];
    stars = [];
    for (let i = 0; i < 24; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.68,
        r: 2 + Math.random() * 2.8,
        phase: Math.random() * Math.PI * 2,
        speed: 1.8 + Math.random() * 2.2
      });
    }
    confetti = [];
    for (let i = 0; i < 95; i++) {
      confetti.push({
        x: Math.random() * w,
        y: -Math.random() * h,
        vx: (Math.random() - 0.5) * 42,
        vy: 55 + Math.random() * 85,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 4.5,
        color: palette[i % palette.length]
      });
    }
    fireworks = [];
    for (let i = 0; i < 8; i++) {
      fireworks.push({
        cx: w * (0.14 + Math.random() * 0.72),
        cy: h * (0.12 + Math.random() * 0.34),
        delay: i * 0.55,
        duration: 1.35,
        color: palette[(i * 2) % palette.length],
        rays: 14
      });
    }
  }

  function renderVictoryCanvas(ts) {
    if (!canvas) return;
    const dpr = global.devicePixelRatio || 1;
    const w = Math.max(200, global.innerWidth);
    const h = Math.max(200, global.innerHeight);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (!startTime) startTime = ts;
    const elapsed = (ts - startTime) / 1000;
    const dt = 1 / 60;

    stars.forEach(s => {
      const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 245, 157, ${a})`;
      ctx.fill();
    });

    const loopT = elapsed % 5.2;
    fireworks.forEach(fw => {
      const ft = loopT - fw.delay;
      if (ft < 0 || ft > fw.duration) return;
      const p = ft / fw.duration;
      const ease = 1 - Math.pow(1 - p, 2);
      const alpha = Math.max(0, 1 - p);
      for (let r = 0; r < fw.rays; r++) {
        const ang = (r * 2 * Math.PI) / fw.rays;
        const dist = 12 + ease * 78;
        const px = fw.cx + dist * Math.cos(ang);
        const py = fw.cy + dist * Math.sin(ang);
        ctx.beginPath();
        ctx.arc(px, py, 2.8 * (1 - p * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = Ludo.Particles.hexToRgba(fw.color, alpha);
        ctx.fill();
      }
    });

    confetti.forEach(c => {
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += c.vrot * dt;
      if (c.y > h + 20) {
        c.y = -15;
        c.x = Math.random() * w;
      }
      if (c.x < -20) c.x = w + 15;
      if (c.x > w + 20) c.x = -15;

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    });

    rafId = global.requestAnimationFrame(renderVictoryCanvas);
  }

  const Victory = {
    show: function (summary) {
      const overlay = document.getElementById('overlay-victory');
      canvas = document.getElementById('victory-canvas');
      if (!overlay || !summary) return;

      const winMeta = Ludo.Themes.PLAYER_COLORS[summary.winnerColor] || { color: '#FFD54F', name: summary.winnerColor };
      const modeObj = Ludo.Engine.GAME_MODES[summary.gameMode] || { title: summary.gameMode };

      const avatar = document.getElementById('victory-avatar');
      avatar.style.background = winMeta.color;
      avatar.textContent = (summary.winnerName || 'P').charAt(0).toUpperCase();

      document.getElementById('victory-winner-name').textContent = `${summary.winnerName} Wins!`;
      const pill = document.getElementById('victory-color-pill');
      pill.textContent = winMeta.name || summary.winnerColor;
      pill.style.background = winMeta.color;

      document.getElementById('victory-mode-pill').textContent = `${modeObj.title} • ${summary.playerCount} Players`;
      document.getElementById('vstat-duration').textContent = formatDuration(summary.durationSeconds);
      document.getElementById('vstat-rolls').textContent = String(summary.totalDiceRolls);
      document.getElementById('vstat-coins').textContent = `+${summary.coinsEarned}`;
      document.getElementById('vstat-wcap').textContent = String(summary.winnerCaptures);
      document.getElementById('vstat-senthome').textContent = String(summary.totalTokensSentHome);
      document.getElementById('vstat-finished').textContent = `${summary.winnerFinishedTokens}/${summary.winnerTotalTokens}`;

      const listEl = document.getElementById('victory-rankings-list');
      listEl.innerHTML = '';
      (summary.rankings || []).forEach(r => {
        const cHex = (Ludo.Themes.PLAYER_COLORS[r.color] || {}).color || '#FFFFFF';
        const row = document.createElement('div');
        row.className = 'vrank-row' + (r.isWinner ? ' winner' : '');
        row.innerHTML = `
          <div class="vrank-left">
            <span class="vrank-num">${r.rank}</span>
            <span class="vrank-dot" style="background:${cHex}"></span>
            <span class="vrank-name">${escapeHtml(r.playerName)}</span>
          </div>
          <span class="vrank-score">${r.finishedTokens}/${r.totalTokens} home • ${r.capturesMade} cap</span>
        `;
        listEl.appendChild(row);
      });

      overlay.classList.remove('hidden');
      startTime = 0;
      initParticles(global.innerWidth, global.innerHeight, winMeta.color);
      if (rafId) global.cancelAnimationFrame(rafId);
      rafId = global.requestAnimationFrame(renderVictoryCanvas);
    },
    hide: function () {
      const overlay = document.getElementById('overlay-victory');
      if (overlay) overlay.classList.add('hidden');
      if (rafId) {
        global.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  Ludo.Victory = Victory;
})(window);

// ==================== app.js ====================
(function (global) {
  'use strict';
  const Ludo = (global.Ludo = global.Ludo || {});

  const SCREEN_IDS = {
    HOME: 'screen-home',
    SETUP: 'screen-setup',
    GAME: 'screen-game',
    SHOP: 'screen-shop',
    STATS: 'screen-stats',
    RULES: 'screen-rules',
    HOW_TO_PLAY: 'screen-guide'
  };

  const MODE_ICONS = {
    CLASSIC: '♛',
    QUICK: '⚡',
    OPEN_START: '🔓',
    HEAD_START: '🚀',
    TWO_TOKEN: '✌',
    MASTER: '⚔'
  };

  const MODE_BADGE_COLORS = {
    CLASSIC: '#D4A738',
    QUICK: '#00897B',
    OPEN_START: '#1E88E5',
    HEAD_START: '#8E24AA',
    TWO_TOKEN: '#F57C00',
    MASTER: '#E53935'
  };

  const DEFAULT_SEAT_TEMPLATES = [
    { name: 'Player 1', type: 'HUMAN' },
    { name: 'Bot Blue', type: 'AI_MEDIUM' },
    { name: 'Bot Yellow', type: 'AI_MEDIUM' },
    { name: 'Bot Purple', type: 'AI_MEDIUM' },
    { name: 'Bot Green', type: 'AI_MEDIUM' },
    { name: 'Bot Orange', type: 'AI_MEDIUM' }
  ];

  // App State
  let currentScreen = 'HOME';
  let navHistory = [];
  let rules = null;
  let themePrefs = null;

  // Match Setup State
  const setupState = {
    playerCount: 4,
    gameMode: 'CLASSIC',
    headStartCount: 1,
    seats: DEFAULT_SEAT_TEMPLATES.map((t, idx) => ({
      name: t.name,
      type: t.type,
      color: Ludo.Geometry.Hex.orderedColors[idx]
    })),
    boardHintVisible: false
  };

  // Active Match State
  let engine = null;
  let matchSessionId = 0;
  let matchElapsedSeconds = 0;
  let elapsedTimerId = null;
  let aiTimerId = null;
  let rollTimerId = null;
  let hopTimerId = null;
  let isRollingDice = false;
  let rollingFakeFace = 1;
  let playerLastDice = {};
  let showSixBonusBanner = false;
  let isAnimatingMove = false;
  let victoryTriggered = false;
  let sessionCoinsEarned = 0;
  let lastMatchConfig = null;

  // Shop & Preview State
  let shopCategory = 'BOARD';
  let shopNotice = null;
  let previewItem = null;
  let previewIsHex = true;
  let previewRafId = null;

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyCurrentTheme() {
    themePrefs = Ludo.Shop.getThemePreferences();
    Ludo.Themes.applyThemeToDocument(themePrefs);
  }

  function playClick() {
    Ludo.Audio.playButtonClick();
  }

  function navigateTo(screenKey, options) {
    const opts = options || {};
    if (!SCREEN_IDS[screenKey]) return;
    if (!opts.skipHistory && currentScreen !== screenKey && currentScreen !== 'GAME') {
      navHistory.push(currentScreen);
    }
    currentScreen = screenKey;

    Object.keys(SCREEN_IDS).forEach(k => {
      const el = $(SCREEN_IDS[k]);
      if (el) el.classList.toggle('active', k === screenKey);
    });
    document.body.classList.toggle('on-home', screenKey === 'HOME');

    if (screenKey !== 'GAME') {
      pauseBackgroundTimersForNav();
    }

    if (screenKey === 'HOME') renderHome();
    else if (screenKey === 'SETUP') renderSetup();
    else if (screenKey === 'GAME') renderGameScreenActive();
    else if (screenKey === 'SHOP') renderShop();
    else if (screenKey === 'STATS') renderStats();
    else if (screenKey === 'RULES') renderSettings();
  }

  function navigateBack() {
    const prev = navHistory.pop();
    navigateTo(prev || 'HOME', { skipHistory: true });
  }

  function pauseBackgroundTimersForNav() {
    if (elapsedTimerId) {
      clearInterval(elapsedTimerId);
      elapsedTimerId = null;
    }
  }

  function clearPendingMatchTimers() {
    if (aiTimerId) { clearTimeout(aiTimerId); aiTimerId = null; }
    if (rollTimerId) { clearTimeout(rollTimerId); rollTimerId = null; }
    if (hopTimerId) { clearTimeout(hopTimerId); hopTimerId = null; }
    isRollingDice = false;
    isAnimatingMove = false;
  }

  // ==================== 1. HOME SCREEN ====================
  function renderHome() {
    const coins = Ludo.Shop.getCoins();
    const stats = Ludo.Storage.getStats();
    const saved = Ludo.Storage.getActiveGame();

    $('home-coins').textContent = String(coins);
    $('home-wins-badge').textContent = `• ${stats.totalWins}W`;

    const resumeBtn = $('btn-resume-match');
    if (saved) {
      resumeBtn.classList.remove('hidden');
      const modeObj = Ludo.Engine.GAME_MODES[saved.gameMode] || { title: saved.gameMode };
      resumeBtn.querySelector('span').textContent = `RESUME SAVED MATCH (${modeObj.title.toUpperCase()} • ${saved.players.length}P)`;
    } else {
      resumeBtn.classList.add('hidden');
    }

    const grid = $('home-modes-grid');
    grid.innerHTML = '';
    Object.values(Ludo.Engine.GAME_MODES).forEach(mode => {
      const btn = document.createElement('button');
      btn.className = 'home-mode-tile';
      btn.setAttribute('data-testid', `home_mode_${mode.id}`);
      btn.innerHTML = `
        <div class="mode-icon-badge" style="background:${MODE_BADGE_COLORS[mode.id] || '#D4A738'}">${MODE_ICONS[mode.id] || '★'}</div>
        <div class="home-mode-title">${escapeHtml(mode.title)}</div>
        <div class="home-mode-sub">${escapeHtml(mode.shortSub)}</div>
      `;
      btn.addEventListener('click', function () {
        playClick();
        setupState.gameMode = mode.id;
        navigateTo('SETUP');
      });
      grid.appendChild(btn);
    });

    const dailyBtn = $('btn-dock-daily');
    const dailyLbl = $('daily-reward-label');
    if (Ludo.Shop.canClaimDailyReward()) {
      dailyBtn.classList.remove('claimed');
      dailyLbl.textContent = '+150';
    } else {
      dailyBtn.classList.add('claimed');
      dailyLbl.textContent = 'Claimed';
    }

    global.requestAnimationFrame(function () {
      Ludo.BoardRenderer.drawMiniHexBoard($('home-mini-hex-canvas'), themePrefs.boardThemeId, themePrefs.tokenThemeId);
    });
  }

  // ==================== 2. MATCH SETUP SCREEN ====================
  function getActiveBoardColors(count) {
    return count <= 4
      ? Ludo.Geometry.Square.orderedColors
      : Ludo.Geometry.Hex.orderedColors;
  }

  function ensureValidSeatColors() {
    const allowed = getActiveBoardColors(setupState.playerCount);
    const used = new Set();
    for (let i = 0; i < setupState.playerCount; i++) {
      const c = setupState.seats[i].color;
      if (allowed.includes(c) && !used.has(c)) {
        used.add(c);
      } else {
        const free = allowed.find(col => !used.has(col)) || allowed[i % allowed.length];
        setupState.seats[i].color = free;
        used.add(free);
      }
    }
  }

  function cycleSeatColor(seatIndex) {
    const allowed = getActiveBoardColors(setupState.playerCount);
    const current = setupState.seats[seatIndex].color;
    const curPos = Math.max(0, allowed.indexOf(current));
    const nextColor = allowed[(curPos + 1) % allowed.length];

    // If another active seat holds nextColor, swap them cleanly
    for (let i = 0; i < setupState.playerCount; i++) {
      if (i !== seatIndex && setupState.seats[i].color === nextColor) {
        setupState.seats[i].color = current;
        break;
      }
    }
    setupState.seats[seatIndex].color = nextColor;
    renderSetup();
  }

  function drawSetupBoardPreviews() {
    ensureValidSeatColors();
    const isSquare = setupState.playerCount <= 4;
    const activeColorsSet = new Set(setupState.seats.slice(0, setupState.playerCount).map(s => s.color));
    global.requestAnimationFrame(function () {
      Ludo.BoardRenderer.drawMiniSquareBoard(
        $('setup-square-preview'),
        themePrefs.boardThemeId,
        themePrefs.tokenThemeId,
        isSquare ? activeColorsSet : null
      );
      Ludo.BoardRenderer.drawMiniHexBoard(
        $('setup-hex-preview'),
        themePrefs.boardThemeId,
        themePrefs.tokenThemeId,
        !isSquare ? activeColorsSet : null
      );
    });
  }

  function renderSetup() {
    ensureValidSeatColors();
    const isSquare = setupState.playerCount <= 4;

    const sqCard = $('card-preview-square');
    const hxCard = $('card-preview-hex');
    sqCard.classList.toggle('selected', isSquare);
    hxCard.classList.toggle('selected', !isSquare);

    sqCard.querySelector('.board-preview-pill').textContent = (isSquare ? '✓ ' : '') + 'Square Board';
    sqCard.querySelector('.board-preview-sub').textContent = '2–4 Players' + (isSquare ? ' • ACTIVE' : '');
    hxCard.querySelector('.board-preview-pill').textContent = (!isSquare ? '✓ ' : '') + 'Hexagonal Board';
    hxCard.querySelector('.board-preview-sub').textContent = '5–6 Players' + (!isSquare ? ' • ACTIVE' : '');

    const hintEl = $('setup-board-hint');
    if (setupState.boardHintVisible) {
      hintEl.classList.remove('hidden');
      hintEl.textContent = isSquare
        ? 'Select 5P or 6P below to automatically switch to the 6-Player Hexagonal Board.'
        : 'Select 2P, 3P, or 4P below to automatically switch to the 4-Player Square Board.';
    } else {
      hintEl.classList.add('hidden');
    }

    drawSetupBoardPreviews();

    const modesGrid = $('setup-modes-grid');
    modesGrid.innerHTML = '';
    Object.values(Ludo.Engine.GAME_MODES).forEach(mode => {
      const card = document.createElement('button');
      card.className = 'setup-mode-card' + (setupState.gameMode === mode.id ? ' selected' : '');
      card.setAttribute('data-testid', `mode_${mode.id}`);
      card.innerHTML = `
        <div class="setup-mode-icon">${MODE_ICONS[mode.id] || '★'}</div>
        <div class="setup-mode-title">${escapeHtml(mode.title)}</div>
        <div class="setup-mode-sub">${escapeHtml(mode.shortSub)}</div>
      `;
      card.addEventListener('click', function () {
        playClick();
        setupState.gameMode = mode.id;
        renderSetup();
      });
      modesGrid.appendChild(card);
    });

    const hsPicker = $('setup-headstart-picker');
    if (setupState.gameMode === 'HEAD_START') {
      hsPicker.classList.remove('hidden');
      hsPicker.querySelectorAll('.headstart-opt').forEach(btn => {
        btn.classList.toggle('selected', Number(btn.dataset.count) === setupState.headStartCount);
      });
    } else {
      hsPicker.classList.add('hidden');
    }

    document.querySelectorAll('.count-btn').forEach(btn => {
      btn.classList.toggle('selected', Number(btn.dataset.count) === setupState.playerCount);
    });

    $('setup-board-indicator').textContent = (isSquare ? 'SQUARE BOARD' : 'HEXAGONAL BOARD') + ` • ${setupState.playerCount} ACTIVE SEATS`;

    const playersList = $('setup-players-list');
    playersList.innerHTML = '';
    let humanCount = 0;

    for (let i = 0; i < setupState.playerCount; i++) {
      const seat = setupState.seats[i];
      if (seat.type === 'HUMAN') humanCount++;
      const cMeta = Ludo.Themes.PLAYER_COLORS[seat.color] || Ludo.Themes.PLAYER_COLORS.RED;

      const card = document.createElement('div');
      card.className = 'player-config-card' + (seat.type === 'HUMAN' ? ' is-human' : '');
      card.setAttribute('data-testid', `player_config_${i}`);

      const topRow = document.createElement('div');
      topRow.className = 'player-config-top';

      const dot = document.createElement('div');
      dot.className = 'player-pawn-dot';
      dot.style.background = cMeta.color;

      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 18;
      input.readOnly = false;
      input.disabled = false;
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.enterKeyHint = 'done';
      input.placeholder = `Player ${i + 1} name`;
      input.className = 'player-name-input';
      input.value = seat.name;
      input.setAttribute('aria-label', `Player ${i + 1} name`);
      input.setAttribute('data-testid', `player_name_input_${i}`);
      const syncName = function (ev) {
        seat.name = ev.target.value;
      };
      input.addEventListener('input', syncName);
      input.addEventListener('change', syncName);
      input.addEventListener('keydown', function (ev) {
        ev.stopPropagation();
        if (ev.key === 'Enter') {
          ev.preventDefault();
          input.blur();
        }
      });

      const swapBtn = document.createElement('button');
      swapBtn.className = 'swap-color-btn';
      swapBtn.style.background = cMeta.dark;
      swapBtn.style.border = `1px solid ${cMeta.light}`;
      swapBtn.setAttribute('data-testid', `swap_color_${i}`);
      swapBtn.innerHTML = `<span class="color-chip-dot" style="background:${cMeta.color}"></span><span>${escapeHtml(cMeta.label)} ↻</span>`;
      swapBtn.addEventListener('click', function () {
        playClick();
        cycleSeatColor(i);
      });

      topRow.appendChild(dot);
      topRow.appendChild(input);
      topRow.appendChild(swapBtn);

      const typeRow = document.createElement('div');
      typeRow.className = 'player-type-row';
      const types = [
        { id: 'HUMAN', label: 'Human' },
        { id: 'AI_EASY', label: 'Easy AI' },
        { id: 'AI_MEDIUM', label: 'Med AI' },
        { id: 'AI_HARD', label: 'Hard AI' }
      ];
      types.forEach(t => {
        const pill = document.createElement('button');
        const sel = seat.type === t.id;
        pill.className = 'type-pill-btn' + (sel ? ' selected' : '') + (sel && t.id === 'HUMAN' ? ' is-human' : '');
        pill.textContent = t.label;
        pill.setAttribute('data-testid', `type_${i}_${t.id}`);
        pill.addEventListener('click', function () {
          playClick();
          seat.type = t.id;
          renderSetup();
        });
        typeRow.appendChild(pill);
      });

      card.appendChild(topRow);
      card.appendChild(typeRow);
      playersList.appendChild(card);
    }

    const canStart = humanCount >= 1;
    $('setup-min-human-warning').classList.toggle('hidden', canStart);
    $('btn-start-match').disabled = !canStart;

    const modeTitle = (Ludo.Engine.GAME_MODES[setupState.gameMode] || { title: setupState.gameMode }).title;
    $('start-match-subtitle').textContent = `${setupState.playerCount} Players • ${isSquare ? 'Square Board' : 'Hexagonal Board'} • ${modeTitle}`;
  }

  // ==================== 3. MATCH LIFECYCLE & GAMEPLAY ====================
  function createPlayersFromSetup(config) {
    const geom = config.boardType === 'FOUR_PLAYER_SQUARE' ? Ludo.Geometry.Square : Ludo.Geometry.Hex;
    const tokenCount = config.gameMode === 'QUICK'
      ? 1
      : (config.gameMode === 'TWO_TOKEN' ? 2 : Math.max(1, Math.min(4, config.rules.startingTokens || 4)));

    return config.seats.map((seat, idx) => {
      const startPos = geom.getStartTrackIndex(seat.color);
      const preDeployed = config.gameMode === 'HEAD_START' ? Math.min(config.headStartCount || 1, tokenCount) : 0;
      const tokens = [];
      for (let t = 0; t < tokenCount; t++) {
        tokens.push({
          id: `${seat.color}_${t}`,
          playerColor: seat.color,
          tokenIndex: t,
          position: t < preDeployed ? startPos : -1,
          isFinished: false
        });
      }
      const cleanName = (seat.name || '').trim() || `Player ${idx + 1}`;
      return {
        color: seat.color,
        name: cleanName,
        type: seat.type,
        hasCapturedOpponent: false,
        isEliminated: false,
        tokens
      };
    });
  }

  function startMatchFromSetup() {
    ensureValidSeatColors();
    const boardType = Ludo.Geometry.boardTypeForCount(setupState.playerCount);
    const config = {
      boardType,
      gameMode: setupState.gameMode,
      headStartCount: setupState.headStartCount,
      rules: Object.assign({}, rules),
      seats: setupState.seats.slice(0, setupState.playerCount).map(s => Object.assign({}, s))
    };
    lastMatchConfig = config;
    startEngineMatch(new Ludo.Engine.LudoGameEngine({
      initialPlayers: createPlayersFromSetup(config),
      gameMode: config.gameMode,
      rules: config.rules,
      boardType: config.boardType
    }), 0);
  }

  function resumeSavedMatch() {
    const saved = Ludo.Storage.getActiveGame();
    if (!saved) return;
    const restored = Ludo.Engine.fromSavedState(saved);
    startEngineMatch(restored, saved.elapsedSeconds || 0);
  }

  function startEngineMatch(newEngine, initialElapsed) {
    clearPendingMatchTimers();
    pauseBackgroundTimersForNav();
    Ludo.Victory.hide();

    matchSessionId++;
    engine = newEngine;
    matchElapsedSeconds = initialElapsed || 0;
    victoryTriggered = false;
    sessionCoinsEarned = 0;
    rollingFakeFace = 1;
    playerLastDice = {};
    showSixBonusBanner = false;
    if (engine.hasRolled && engine.currentDice > 0) {
      const act = engine.activePlayer();
      if (act) playerLastDice[act.color] = engine.currentDice;
      showSixBonusBanner = (engine.currentDice === 6);
    }

    Ludo.BoardRenderer.resetAnimations();
    navigateTo('GAME', { skipHistory: true });
    Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
    scheduleTurnOrResumeState(matchSessionId);
  }

  function renderGameScreenActive() {
    if (!engine) return;
    Ludo.BoardRenderer.attachCanvas($('game-board-canvas'));
    startElapsedTicker();
    renderGameHud();
    syncBoardSnapshot();
  }

  function startElapsedTicker() {
    if (elapsedTimerId) clearInterval(elapsedTimerId);
    elapsedTimerId = setInterval(function () {
      if (engine && !engine.winner && currentScreen === 'GAME' && $('modal-pause').classList.contains('hidden')) {
        matchElapsedSeconds++;
      }
    }, 1000);
  }

  function syncBoardSnapshot() {
    if (!engine) return;
    const active = engine.activePlayer();
    const isHuman = active && active.type === 'HUMAN';
    const legalMoves = (isHuman && engine.hasRolled && !isAnimatingMove && !isRollingDice && !engine.winner)
      ? engine.getLegalMoves()
      : [];

    Ludo.BoardRenderer.setSnapshot({
      boardType: engine.boardType,
      players: engine.players,
      activeColor: active ? active.color : 'RED',
      legalMoves,
      gameMode: engine.gameMode,
      rules: engine.rules,
      themePrefs,
      diceValue: engine.currentDice || 0,
      hasRolled: !!engine.hasRolled,
      isRolling: !!isRollingDice,
      rollingFakeFace: rollingFakeFace || 1,
      isAnimatingMove: !!isAnimatingMove,
      winner: engine.winner || null,
      playerLastDice: Object.assign({}, playerLastDice),
      showSixBonusBanner: !!showSixBonusBanner
    });
  }

  function updateSoundToggleIcon() {
    const svg = $('icon-game-sound');
    if (!svg) return;
    const on = !!(rules && rules.soundEnabled);
    svg.innerHTML = on
      ? '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>'
      : '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>';
  }

  function renderGameHud() {
    if (!engine) return;
    const modeObj = Ludo.Engine.GAME_MODES[engine.gameMode] || { title: engine.gameMode };
    const boardShort = engine.boardType === 'FOUR_PLAYER_SQUARE' ? 'SQUARE' : 'HEX';
    $('game-mode-badge').textContent = `${modeObj.title.toUpperCase()} • ${engine.players.length}P ${boardShort}`;
    $('game-coins').textContent = String(Ludo.Shop.getCoins());
    updateSoundToggleIcon();

    const active = engine.activePlayer();
    const activeMeta = Ludo.Themes.PLAYER_COLORS[active.color] || Ludo.Themes.PLAYER_COLORS.RED;

    const strip = $('game-players-strip');
    strip.innerHTML = '';
    engine.players.forEach((p, idx) => {
      const pMeta = Ludo.Themes.PLAYER_COLORS[p.color] || Ludo.Themes.PLAYER_COLORS.RED;
      const isAct = idx === engine.currentTurnIndex && !engine.winner;
      const finCount = p.tokens.filter(t => t.isFinished || t.position === 999).length;
      const chip = document.createElement('div');
      chip.className = 'player-hud-chip' + (isAct ? ' active' : '');
      chip.style.borderColor = isAct ? 'var(--accent-bright)' : 'rgba(255,255,255,0.25)';

      let pipsHtml = '';
      for (let k = 0; k < p.tokens.length; k++) {
        pipsHtml += `<span class="hud-pip-dot${k < finCount ? ' done' : ''}"></span>`;
      }
      const badgeLabel = p.type === 'HUMAN' ? 'U' : 'AI';
      chip.innerHTML = `
        <span class="hud-chip-badge" style="background:${pMeta.color}">${badgeLabel}</span>
        <span>${escapeHtml(p.name)}</span>
        <span class="hud-pip-dots">${pipsHtml}</span>
      `;
      strip.appendChild(chip);
    });

    const lockBanner = $('game-lock-banner');
    const needsKill = engine.gameMode === 'MASTER' || !!engine.rules.killToEnter;
    if (needsKill && !engine.winner) {
      lockBanner.classList.remove('hidden');
      if (!active.hasCapturedOpponent) {
        lockBanner.classList.remove('unlocked');
        lockBanner.textContent = `🔒 ${active.name}'s Home Path is LOCKED — capture an opponent token to unlock!`;
      } else {
        lockBanner.classList.add('unlocked');
        lockBanner.textContent = `🔓 ${active.name}'s Home Path is UNLOCKED!`;
      }
    } else {
      lockBanner.classList.add('hidden');
    }

    const statusStrip = $('game-status-strip');
    statusStrip.style.background = `linear-gradient(90deg, ${activeMeta.dark}, ${activeMeta.color})`;
    $('game-status-text').textContent = engine.statusMessage;

    const legal = engine.hasRolled ? engine.getLegalMoves() : [];
    const sixBadge = $('game-six-badge');
    if (sixBadge) {
      sixBadge.classList.toggle('hidden', !showSixBonusBanner || !!engine.winner);
    }
    const readyBadge = $('game-ready-badge');
    if (readyBadge) {
      if (engine.hasRolled && legal.length > 0 && active.type === 'HUMAN' && !isAnimatingMove) {
        readyBadge.classList.remove('hidden');
        readyBadge.textContent = `${legal.length} READY`;
      } else {
        readyBadge.classList.add('hidden');
      }
    }

    const avatar = $('active-player-avatar');
    avatar.style.background = activeMeta.color;
    avatar.textContent = active.name.charAt(0).toUpperCase();

    const finTokens = active.tokens.filter(t => t.isFinished || t.position === 999).length;
    const remTokens = active.tokens.length - finTokens;
    $('active-player-name').textContent = active.name + (active.type === 'HUMAN' ? ' (You)' : ' (Bot)');
    $('active-player-tokens').textContent = `${remTokens}/${active.tokens.length} tokens left`;

    const turnBadge = $('active-player-turn-badge');
    if (turnBadge) {
      const canRoll = active.type === 'HUMAN' && !engine.hasRolled && !isRollingDice && !isAnimatingMove && !engine.winner;
      const canMove = active.type === 'HUMAN' && engine.hasRolled && legal.length > 0 && !isAnimatingMove && !engine.winner;
      if (engine.winner) {
        turnBadge.textContent = 'MATCH OVER';
      } else if (isRollingDice) {
        turnBadge.textContent = 'ROLLING DICE...';
      } else if (active.type !== 'HUMAN') {
        turnBadge.textContent = 'AI TURN';
      } else if (canMove) {
        turnBadge.textContent = 'TAP A TOKEN';
      } else if (canRoll) {
        turnBadge.textContent = 'TAP YOUR DICE';
      } else {
        turnBadge.textContent = 'WAIT...';
      }
      turnBadge.classList.toggle('highlight', canRoll || canMove || isRollingDice);
    }
  }

  function scheduleTurnOrResumeState(sid) {
    if (sid !== matchSessionId || !engine || engine.winner) return;
    const active = engine.activePlayer();
    if (!active) return;

    if (engine.hasRolled) {
      const legal = engine.getLegalMoves();
      if (legal.length === 0) {
        aiTimerId = setTimeout(function () {
          if (sid !== matchSessionId || !engine) return;
          showSixBonusBanner = false;
          engine.advanceTurn();
          Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
          renderGameHud();
          syncBoardSnapshot();
          scheduleTurnOrResumeState(sid);
        }, 650);
      } else if (legal.length === 1) {
        aiTimerId = setTimeout(function () {
          if (sid !== matchSessionId || !engine) return;
          executeTokenMove(legal[0]);
        }, 280);
      } else if (active.type !== 'HUMAN') {
        aiTimerId = setTimeout(function () {
          if (sid !== matchSessionId || !engine) return;
          const moveId = engine.getAiMove(active.type);
          if (moveId) executeTokenMove(moveId);
        }, 420);
      }
      return;
    }

    if (active.type !== 'HUMAN') {
      aiTimerId = setTimeout(function () {
        if (sid !== matchSessionId || !engine) return;
        performDiceRoll(active.color);
      }, 520);
    }
  }

  function performDiceRoll(expectedColor) {
    if (!engine || engine.winner || engine.hasRolled || isRollingDice || isAnimatingMove) return;
    const active = engine.activePlayer();
    if (!active) return;
    if (expectedColor && active.color !== expectedColor) return;

    const sid = matchSessionId;
    isRollingDice = true;
    showSixBonusBanner = false;
    rollingFakeFace = Math.floor(Math.random() * 6) + 1;
    Ludo.Audio.playDiceRoll();
    Ludo.Audio.vibrate(25);
    renderGameHud();
    syncBoardSnapshot();

    let ticks = 0;
    const maxTicks = 6;
    function tickRoll() {
      if (sid !== matchSessionId || !engine) return;
      ticks++;
      if (ticks < maxTicks) {
        rollingFakeFace = Math.floor(Math.random() * 6) + 1;
        syncBoardSnapshot();
        rollTimerId = setTimeout(tickRoll, 60);
        return;
      }

      isRollingDice = false;
      const rolled = engine.rollDice();
      playerLastDice[active.color] = rolled;
      showSixBonusBanner = (rolled === 6);
      if (rolled === 6) {
        Ludo.Audio.playSixBonus();
        Ludo.Audio.vibrate(35);
      }

      const legal = engine.getLegalMoves();
      if (legal.length === 0) {
        engine.statusMessage = `${active.name} rolled ${rolled}. No legal moves.`;
        Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
        renderGameHud();
        syncBoardSnapshot();
        aiTimerId = setTimeout(function () {
          if (sid !== matchSessionId || !engine) return;
          showSixBonusBanner = false;
          engine.advanceTurn();
          Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
          renderGameHud();
          syncBoardSnapshot();
          scheduleTurnOrResumeState(sid);
        }, 650);
      } else if (legal.length === 1) {
        engine.statusMessage = `${active.name} rolled ${rolled}! Moving token...`;
        Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
        renderGameHud();
        syncBoardSnapshot();
        aiTimerId = setTimeout(function () {
          if (sid !== matchSessionId || !engine) return;
          executeTokenMove(legal[0]);
        }, 220);
      } else {
        engine.statusMessage = active.type === 'HUMAN'
          ? `${active.name} rolled ${rolled}! Tap a glowing token.`
          : `${active.name} rolled ${rolled}. Choosing move...`;
        Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
        renderGameHud();
        syncBoardSnapshot();
        if (active.type !== 'HUMAN') {
          aiTimerId = setTimeout(function () {
            if (sid !== matchSessionId || !engine) return;
            const moveId = engine.getAiMove(active.type);
            if (moveId) executeTokenMove(moveId);
          }, 420);
        }
      }
    }

    rollTimerId = setTimeout(tickRoll, 60);
  }

  function executeTokenMove(tokenId) {
    if (!engine || engine.winner || isAnimatingMove || isRollingDice) return;
    const legal = engine.getLegalMoves();
    if (!legal.includes(tokenId)) return;

    const sid = matchSessionId;
    const mover = engine.activePlayer();
    const token = mover.tokens.find(t => t.id === tokenId);
    if (!token) return;

    const oldPos = token.position;
    const stepPath = engine.getStepPositionsForToken(tokenId);
    showSixBonusBanner = false;
    isAnimatingMove = true;
    renderGameHud();
    syncBoardSnapshot();

    let stepIdx = 0;
    function nextHop() {
      if (sid !== matchSessionId || !engine) return;
      if (stepIdx < stepPath.length) {
        token.position = stepPath[stepIdx];
        syncBoardSnapshot();
        stepIdx++;
        hopTimerId = setTimeout(nextHop, stepPath.length === 1 ? 85 : 95);
        return;
      }

      // Restore original position so engine.makeMove performs authoritative capture/win/turn transitions
      token.position = oldPos;
      token.isFinished = false;
      const result = engine.makeMove(tokenId);
      isAnimatingMove = false;

      if (!result.moved) {
        renderGameHud();
        syncBoardSnapshot();
        return;
      }

      const finalPos = token.position;
      const isHumanMover = mover.type === 'HUMAN';

      if (result.capturedCount > 0) {
        Ludo.Audio.playCapture();
        Ludo.Audio.vibrate(45);
        // Human-only capture reward: 50 coins per captured token; 0 when AI captures
        const captureCoins = isHumanMover ? (50 * result.capturedCount) : 0;
        if (captureCoins > 0) {
          Ludo.Shop.addCoins(captureCoins);
          sessionCoinsEarned += captureCoins;
        }
        Ludo.BoardRenderer.triggerCaptureFx(mover.color, result.capturedColors, finalPos, captureCoins);
      }

      if (result.unlockedHomePath) {
        Ludo.Audio.playUnlock();
        Ludo.BoardRenderer.triggerUnlockFx(mover.color);
      } else if (finalPos >= 0 && finalPos < engine.geom().TRACK_SIZE && engine.rules.safeStars && engine.isSafeSquare(finalPos)) {
        Ludo.BoardRenderer.triggerSafeZoneFx(mover.color, finalPos);
      }

      if (result.isWin && !victoryTriggered) {
        victoryTriggered = true;
        Ludo.Storage.saveActiveGame(null);

        // Human-only win reward: +300 coins when a human player wins; 0 when AI wins
        const winCoins = isHumanMover ? 300 : 0;
        if (winCoins > 0) {
          Ludo.Shop.addCoins(winCoins);
          sessionCoinsEarned += winCoins;
        }

        recordCompletedMatch(engine, isHumanMover, sessionCoinsEarned);
        renderGameHud();
        syncBoardSnapshot();

        Ludo.Audio.playVictory();
        Ludo.Audio.vibrate(60);

        const summary = engine.buildMatchSummary(matchElapsedSeconds, sessionCoinsEarned);
        setTimeout(function () {
          if (sid !== matchSessionId) return;
          Ludo.Victory.show(summary);
        }, 380);
        return;
      }

      Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
      renderGameHud();
      syncBoardSnapshot();
      scheduleTurnOrResumeState(sid);
    }

    nextHop();
  }

  function recordCompletedMatch(eng, didHumanWin, coinsEarned) {
    const stats = Ludo.Storage.getStats();
    const humanCaptures = eng.players
      .filter(p => p.type === 'HUMAN')
      .reduce((acc, p) => acc + (eng.playerCaptures[p.color] || 0), 0);

    stats.totalGames = (stats.totalGames || 0) + 1;
    if (didHumanWin) {
      stats.totalWins = (stats.totalWins || 0) + 1;
    }
    stats.totalCaptures = (stats.totalCaptures || 0) + humanCaptures;
    if (coinsEarned > (stats.bestWinCoins || 0)) {
      stats.bestWinCoins = coinsEarned;
    }

    const modeObj = Ludo.Engine.GAME_MODES[eng.gameMode] || { title: eng.gameMode };
    const entry = {
      timestamp: Date.now(),
      gameMode: modeObj.title,
      playerCount: eng.players.length,
      winnerName: eng.winner ? eng.winner.name : 'Winner',
      winnerColor: eng.winner ? eng.winner.color : 'RED',
      didHumanWin: !!didHumanWin,
      coinsEarned: coinsEarned || 0,
      durationSeconds: matchElapsedSeconds || 0
    };
    stats.recentMatches = [entry].concat(stats.recentMatches || []).slice(0, 25);
    Ludo.Storage.saveStats(stats);
  }

  // ==================== 4. THEME SHOP SCREEN ====================
  function renderShop() {
    applyCurrentTheme();
    const coins = Ludo.Shop.getCoins();
    const items = Ludo.Shop.getItems();
    $('shop-coins').textContent = String(coins);

    document.querySelectorAll('.shop-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.category === shopCategory);
    });

    const noticeBanner = $('shop-notice-banner');
    if (shopNotice && shopNotice.text) {
      noticeBanner.classList.remove('hidden');
      noticeBanner.classList.toggle('warning', !!shopNotice.isWarning);
      $('shop-notice-text').textContent = shopNotice.text;
    } else {
      noticeBanner.classList.add('hidden');
    }

    const filtered = items.filter(i => i.type === shopCategory);
    const equipped = filtered.find(i => i.isSelected) || filtered[0];
    const defaultId = Ludo.Themes.defaultIdFor(shopCategory);

    // Hero Card
    const heroCard = $('shop-hero-card');
    heroCard.innerHTML = '';
    if (equipped) {
      const artBox = document.createElement('div');
      artBox.className = 'shop-hero-artwork';
      const heroCanvas = document.createElement('canvas');
      heroCanvas.style.width = '100%';
      heroCanvas.style.height = '100%';
      artBox.appendChild(heroCanvas);

      const title = document.createElement('div');
      title.className = 'shop-hero-title';
      title.textContent = equipped.name;

      const desc = document.createElement('div');
      desc.className = 'shop-hero-desc';
      desc.textContent = equipped.desc;

      const actions = document.createElement('div');
      actions.className = 'shop-hero-actions';

      const prevBtn = document.createElement('button');
      prevBtn.className = 'btn-secondary-royal';
      prevBtn.textContent = '👁 Live Preview';
      prevBtn.addEventListener('click', function () {
        playClick();
        openPreviewModal(equipped);
      });
      actions.appendChild(prevBtn);

      if (equipped.id !== defaultId) {
        const revBtn = document.createElement('button');
        revBtn.className = 'btn-outline-royal';
        revBtn.textContent = 'Revert Default';
        revBtn.addEventListener('click', function () {
          playClick();
          handleShopAction('unequip', equipped.id);
        });
        actions.appendChild(revBtn);
      } else {
        const badge = document.createElement('div');
        badge.className = 'shop-badge-equipped';
        badge.textContent = '✓ Equipped';
        actions.appendChild(badge);
      }

      heroCard.appendChild(artBox);
      heroCard.appendChild(title);
      heroCard.appendChild(desc);
      heroCard.appendChild(actions);

      global.requestAnimationFrame(function () {
        Ludo.BoardRenderer.drawShopItemPreview(heroCanvas, equipped, themePrefs);
      });
    }

    // Items Grid
    const grid = $('shop-items-grid');
    grid.innerHTML = '';
    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'shop-item-card' + (item.isSelected ? ' selected' : '');
      card.setAttribute('data-testid', `shop_item_${item.id}`);

      const box = document.createElement('div');
      box.className = 'shop-item-preview-box';
      const itemCanvas = document.createElement('canvas');
      itemCanvas.style.width = '100%';
      itemCanvas.style.height = '100%';
      box.appendChild(itemCanvas);

      if (!item.isUnlocked) {
        const lock = document.createElement('div');
        lock.className = 'shop-state-badge lock';
        lock.textContent = '🔒';
        box.appendChild(lock);
      } else if (item.isSelected) {
        const eq = document.createElement('div');
        eq.className = 'shop-state-badge equipped';
        eq.textContent = '✓';
        box.appendChild(eq);
      }

      const nameEl = document.createElement('div');
      nameEl.className = 'shop-item-name';
      nameEl.textContent = item.name;

      const descEl = document.createElement('div');
      descEl.className = 'shop-item-desc';
      descEl.textContent = item.desc;

      const priceEl = document.createElement('div');
      const canAfford = coins >= item.price;
      priceEl.className = 'shop-item-price' + (item.price === 0 ? ' free' : (!item.isUnlocked && !canAfford ? ' insufficient' : ''));
      if (item.isSelected) priceEl.textContent = 'Equipped';
      else if (item.isUnlocked) priceEl.textContent = 'Unlocked';
      else if (item.price === 0) priceEl.textContent = 'Free';
      else priceEl.textContent = `${item.price} Coins`;

      const actRow = document.createElement('div');
      actRow.className = 'shop-item-actions';

      const eyeBtn = document.createElement('button');
      eyeBtn.className = 'shop-preview-btn';
      eyeBtn.setAttribute('aria-label', `Preview ${item.name}`);
      eyeBtn.setAttribute('data-testid', `preview_btn_${item.id}`);
      eyeBtn.textContent = '👁';
      eyeBtn.addEventListener('click', function () {
        playClick();
        openPreviewModal(item);
      });

      const actBtn = document.createElement('button');
      actBtn.setAttribute('data-testid', `action_btn_${item.id}`);
      if (item.isSelected && item.id !== defaultId) {
        actBtn.className = 'shop-action-btn unequip';
        actBtn.textContent = 'Unequip';
        actBtn.addEventListener('click', function () {
          playClick();
          handleShopAction('unequip', item.id);
        });
      } else if (item.isSelected) {
        actBtn.className = 'shop-action-btn';
        actBtn.textContent = 'Active';
        actBtn.disabled = true;
      } else if (item.isUnlocked) {
        actBtn.className = 'shop-action-btn equip';
        actBtn.textContent = 'Equip';
        actBtn.addEventListener('click', function () {
          playClick();
          handleShopAction('equip', item.id);
        });
      } else {
        actBtn.className = 'shop-action-btn' + (canAfford ? ' equip' : ' locked-poor');
        actBtn.textContent = `Buy ${item.price}`;
        actBtn.addEventListener('click', function () {
          playClick();
          handleShopAction('buy', item.id);
        });
      }

      actRow.appendChild(eyeBtn);
      actRow.appendChild(actBtn);

      card.appendChild(box);
      card.appendChild(nameEl);
      card.appendChild(descEl);
      card.appendChild(priceEl);
      card.appendChild(actRow);
      grid.appendChild(card);

      global.requestAnimationFrame(function () {
        Ludo.BoardRenderer.drawShopItemPreview(itemCanvas, item, themePrefs);
      });
    });
  }

  function handleShopAction(action, itemId) {
    let res;
    if (action === 'buy') res = Ludo.Shop.purchaseItem(itemId);
    else if (action === 'equip') res = Ludo.Shop.equipItem(itemId);
    else res = Ludo.Shop.unequipItem(itemId);

    shopNotice = {
      text: res.message,
      isWarning: !res.ok
    };
    applyCurrentTheme();
    renderShop();
    if (previewItem && !$('modal-preview').classList.contains('hidden')) {
      const updated = Ludo.Shop.getItems().find(i => i.id === previewItem.id);
      if (updated) {
        previewItem = updated;
        refreshPreviewModalControls();
      }
    }
  }

  function openPreviewModal(item) {
    previewItem = item;
    $('modal-preview').classList.remove('hidden');
    refreshPreviewModalControls();
    startPreviewLoop();
  }

  function closePreviewModal() {
    $('modal-preview').classList.add('hidden');
    previewItem = null;
    if (previewRafId) {
      global.cancelAnimationFrame(previewRafId);
      previewRafId = null;
    }
  }

  function refreshPreviewModalControls() {
    if (!previewItem) return;
    const coins = Ludo.Shop.getCoins();
    const defaultId = Ludo.Themes.defaultIdFor(previewItem.type);
    $('preview-item-name').textContent = previewItem.name;
    $('preview-item-desc').textContent = previewItem.desc;
    $('btn-preview-board-toggle').textContent = previewIsHex ? 'Hex (6P)' : 'Square (4P)';

    const btn = $('btn-preview-action');
    btn.disabled = false;
    if (previewItem.isSelected && previewItem.id !== defaultId) {
      btn.textContent = 'Unequip (Revert)';
    } else if (previewItem.isSelected) {
      btn.textContent = 'Equipped';
      btn.disabled = true;
    } else if (previewItem.isUnlocked) {
      btn.textContent = 'Equip Now';
    } else if (coins >= previewItem.price) {
      btn.textContent = `Buy for ${previewItem.price} Coins`;
    } else {
      btn.textContent = `Need ${previewItem.price} Coins`;
    }
  }

  function startPreviewLoop() {
    if (previewRafId) global.cancelAnimationFrame(previewRafId);
    function frame(ts) {
      if (!previewItem || $('modal-preview').classList.contains('hidden')) {
        previewRafId = null;
        return;
      }
      const phase = (ts % 4000) / 4000 * Math.PI * 2;
      Ludo.BoardRenderer.drawLivePreviewScene($('preview-stage-canvas'), previewItem, themePrefs, previewIsHex, phase);
      previewRafId = global.requestAnimationFrame(frame);
    }
    previewRafId = global.requestAnimationFrame(frame);
  }

  // ==================== 5. STATISTICS SCREEN ====================
  function renderStats() {
    const s = Ludo.Storage.getStats();
    const games = s.totalGames || 0;
    const wins = s.totalWins || 0;
    const rate = games > 0 ? Math.round((wins / games) * 100) : 0;

    $('stat-games').textContent = String(games);
    $('stat-wins').textContent = String(wins);
    $('stat-winrate').textContent = `${rate}%`;
    $('stat-captures').textContent = String(s.totalCaptures || 0);
    $('stat-best-reward').textContent = `+${s.bestWinCoins || 0}`;

    const list = $('stats-history-list');
    list.innerHTML = '';
    const matches = s.recentMatches || [];
    if (!matches.length) {
      const empty = document.createElement('div');
      empty.className = 'royal-card';
      empty.style.textAlign = 'center';
      empty.style.color = 'var(--muted-text)';
      empty.textContent = 'No completed matches yet. Finish a game to see your history!';
      list.appendChild(empty);
      return;
    }

    matches.forEach(m => {
      const mins = Math.floor((m.durationSeconds || 0) / 60);
      const secs = (m.durationSeconds || 0) % 60;
      const dur = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      const card = document.createElement('div');
      card.className = 'history-card';
      card.innerHTML = `
        <div class="history-meta">
          <div class="history-title">${escapeHtml(m.winnerName)} won (${escapeHtml(m.winnerColor)})</div>
          <div class="history-sub">${escapeHtml(m.gameMode)} • ${m.playerCount} Players • ${dur}</div>
          <div class="history-details">${m.didHumanWin ? `You won +${m.coinsEarned} coins` : 'Bot Victory'}</div>
        </div>
        <div class="history-pill ${m.didHumanWin ? 'won' : 'lost'}">${m.didHumanWin ? 'WON' : 'LOST'}</div>
      `;
      list.appendChild(card);
    });
  }

  // ==================== 6. RULES & SETTINGS SCREEN ====================
  function makeToggleCard(title, sub, checked, enabled, testId, onChange) {
    const card = document.createElement('div');
    card.className = 'setting-card' + (!enabled ? ' disabled' : '');

    const info = document.createElement('div');
    info.innerHTML = `<div class="setting-title">${escapeHtml(title)}</div><div class="setting-sub">${escapeHtml(sub)}</div>`;

    const label = document.createElement('label');
    label.className = 'toggle-switch';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = !!checked;
    input.disabled = !enabled;
    if (testId) input.setAttribute('data-testid', testId);
    input.addEventListener('change', function () {
      onChange(!!input.checked);
    });
    const slider = document.createElement('span');
    slider.className = 'toggle-slider';

    label.appendChild(input);
    label.appendChild(slider);
    card.appendChild(info);
    card.appendChild(label);
    return card;
  }

  function makeVolumeCard(title, valueFloat, enabled, testId, onChange) {
    const pct = Math.round(Math.max(0, Math.min(1, valueFloat)) * 100);
    const card = document.createElement('div');
    card.className = 'setting-card setting-card-col' + (!enabled ? ' disabled' : '');

    const hdr = document.createElement('div');
    hdr.className = 'volume-header';
    const titleEl = document.createElement('span');
    titleEl.className = 'setting-title';
    titleEl.textContent = title;
    const pctEl = document.createElement('span');
    pctEl.className = 'volume-pct';
    pctEl.textContent = `${pct}%`;
    hdr.appendChild(titleEl);
    hdr.appendChild(pctEl);

    const range = document.createElement('input');
    range.type = 'range';
    range.className = 'royal-range';
    range.min = '0';
    range.max = '100';
    range.value = String(pct);
    range.disabled = !enabled;
    if (testId) range.setAttribute('data-testid', testId);
    range.addEventListener('input', function () {
      pctEl.textContent = `${range.value}%`;
      onChange(Number(range.value) / 100);
    });

    card.appendChild(hdr);
    card.appendChild(range);
    return card;
  }

  function updateRules(patch, silentAudioClick) {
    rules = Object.assign({}, rules, patch);
    Ludo.Storage.saveRules(rules);
    Ludo.Audio.applyRules(rules);
    if (!silentAudioClick) playClick();
    if (engine) {
      engine.rules = Object.assign({}, rules);
      syncBoardSnapshot();
    }
    renderSettings();
  }

  function renderSettings() {
    const container = $('settings-content');
    container.innerHTML = '';

    const divAudio = document.createElement('div');
    divAudio.className = 'royal-divider';
    divAudio.innerHTML = '<span>AUDIO &amp; HAPTICS</span>';
    container.appendChild(divAudio);

    container.appendChild(makeToggleCard(
      'Master Sound',
      'Enable or mute all game music & sound effects',
      rules.soundEnabled,
      true,
      'setting_master_sound',
      function (v) { updateRules({ soundEnabled: v }, !v); }
    ));

    container.appendChild(makeToggleCard(
      'Background Music',
      'Seamless Island Adventure music loop',
      rules.musicEnabled,
      rules.soundEnabled,
      'setting_bgm_toggle',
      function (v) { updateRules({ musicEnabled: v }); }
    ));

    container.appendChild(makeToggleCard(
      'Sound Effects',
      'Master switch for dice, captures, chimes & clicks',
      rules.sfxEnabled,
      rules.soundEnabled,
      'setting_sfx_toggle',
      function (v) { updateRules({ sfxEnabled: v }); }
    ));

    container.appendChild(makeVolumeCard(
      'Background Music Volume',
      rules.musicVolume,
      rules.soundEnabled && rules.musicEnabled,
      'slider_music_volume',
      function (val) {
        rules = Object.assign({}, rules, { musicVolume: val });
        Ludo.Storage.saveRules(rules);
        Ludo.Audio.setMusicVolume(val);
      }
    ));

    container.appendChild(makeVolumeCard(
      'Sound Effects Volume',
      rules.sfxVolume,
      rules.soundEnabled && rules.sfxEnabled,
      'slider_sfx_volume',
      function (val) {
        rules = Object.assign({}, rules, { sfxVolume: val });
        Ludo.Storage.saveRules(rules);
        Ludo.Audio.setSfxVolume(val);
      }
    ));

    container.appendChild(makeToggleCard(
      'Dice & Six Bonus Sounds',
      'Dice roll audio & 6-roll chime',
      rules.diceSoundEnabled,
      rules.soundEnabled && rules.sfxEnabled,
      'setting_dice_sfx',
      function (v) { updateRules({ diceSoundEnabled: v }); }
    ));

    container.appendChild(makeToggleCard(
      'Capture & Unlock Sounds',
      'Token capture & Master unlock chime',
      rules.captureSoundEnabled,
      rules.soundEnabled && rules.sfxEnabled,
      'setting_capture_sfx',
      function (v) { updateRules({ captureSoundEnabled: v }); }
    ));

    container.appendChild(makeToggleCard(
      'Victory Fanfare',
      'Bell fanfare when a match winner is crowned',
      rules.victorySoundEnabled,
      rules.soundEnabled && rules.sfxEnabled,
      'setting_victory_sfx',
      function (v) { updateRules({ victorySoundEnabled: v }); }
    ));

    container.appendChild(makeToggleCard(
      'UI Button Clicks',
      'Tactile click sound on menus & buttons',
      rules.buttonSoundEnabled,
      rules.soundEnabled && rules.sfxEnabled,
      'setting_button_sfx',
      function (v) { updateRules({ buttonSoundEnabled: v }); }
    ));

    container.appendChild(makeToggleCard(
      'Haptic Vibration',
      'Subtle vibration feedback on supported devices',
      rules.vibrationEnabled,
      rules.soundEnabled,
      'setting_vibration',
      function (v) { updateRules({ vibrationEnabled: v }); }
    ));

    const divMatch = document.createElement('div');
    divMatch.className = 'royal-divider';
    divMatch.innerHTML = '<span>MATCH RULES &amp; TOKENS</span>';
    container.appendChild(divMatch);

    // Tokens per player card
    const tokenCard = document.createElement('div');
    tokenCard.className = 'royal-card';
    tokenCard.innerHTML = `
      <div class="setting-title">Tokens Per Player</div>
      <div class="setting-sub">Classic mode token count (1, 2, or 4 tokens)</div>
    `;
    const tokenRow = document.createElement('div');
    tokenRow.className = 'tokens-per-player-row';
    [1, 2, 4].forEach(cnt => {
      const btn = document.createElement('button');
      btn.className = 'token-count-opt' + (rules.startingTokens === cnt ? ' selected' : '');
      btn.textContent = `${cnt} ${cnt === 1 ? 'Token' : 'Tokens'}`;
      btn.addEventListener('click', function () {
        updateRules({ startingTokens: cnt });
      });
      tokenRow.appendChild(btn);
    });
    tokenCard.appendChild(tokenRow);
    container.appendChild(tokenCard);

    const ruleDefs = [
      { key: 'extraTurnOn6', title: 'Extra Turn on 6', sub: 'Rolling a 6 grants another dice roll' },
      { key: 'extraTurnOnCapture', title: 'Extra Turn on Capture', sub: 'Capturing an opponent token grants a bonus roll' },
      { key: 'safeStars', title: 'Safe Star & Start Squares', sub: 'Protect tokens resting on Star and Start squares' },
      { key: 'exactFinish', title: 'Exact Roll to Finish', sub: 'Must roll exact number to enter center triangle' },
      { key: 'killToEnter', title: 'Capture to Unlock Home', sub: 'Enforce Master capture lock across all modes' },
      { key: 'tokenStacking', title: 'Stack Friendly Tokens', sub: 'Allow multiple friendly tokens on the same cell' }
    ];
    ruleDefs.forEach(rd => {
      container.appendChild(makeToggleCard(
        rd.title,
        rd.sub,
        rules[rd.key],
        true,
        `setting_${rd.key}`,
        function (v) {
          const p = {};
          p[rd.key] = v;
          updateRules(p);
        }
      ));
    });

    const resetBtn = document.createElement('button');
    resetBtn.id = 'btn-open-reset';
    resetBtn.className = 'btn-danger-royal';
    resetBtn.style.marginTop = '8px';
    resetBtn.textContent = 'Reset All Progress & Coins';
    resetBtn.addEventListener('click', function () {
      playClick();
      $('modal-reset').classList.remove('hidden');
    });
    container.appendChild(resetBtn);
  }

  // ==================== WIRE STATIC EVENT LISTENERS ====================
  function bindEvents() {
    // Home
    $('btn-hud-stats').addEventListener('click', function () { playClick(); navigateTo('STATS'); });
    $('btn-hud-shop').addEventListener('click', function () { playClick(); navigateTo('SHOP'); });
    $('btn-hud-settings').addEventListener('click', function () { playClick(); navigateTo('RULES'); });
    $('btn-home-emblem').addEventListener('click', function () { playClick(); navigateTo('SETUP'); });
    $('btn-play-now').addEventListener('click', function () { playClick(); navigateTo('SETUP'); });
    $('btn-resume-match').addEventListener('click', function () { playClick(); resumeSavedMatch(); });
    $('btn-dock-shop').addEventListener('click', function () { playClick(); navigateTo('SHOP'); });
    $('btn-dock-rules').addEventListener('click', function () { playClick(); navigateTo('RULES'); });
    $('btn-dock-guide').addEventListener('click', function () { playClick(); navigateTo('HOW_TO_PLAY'); });
    $('btn-dock-daily').addEventListener('click', function () {
      playClick();
      const res = Ludo.Shop.claimDailyReward();
      if (res.ok) {
        Ludo.Audio.playSixBonus();
        renderHome();
      }
    });

    // Setup
    $('btn-setup-back').addEventListener('click', function () { playClick(); navigateTo('HOME', { skipHistory: true }); });
    $('btn-setup-settings').addEventListener('click', function () { playClick(); navigateTo('RULES'); });
    $('card-preview-square').addEventListener('click', function () {
      playClick();
      setupState.boardHintVisible = setupState.playerCount > 4;
      renderSetup();
    });
    $('card-preview-hex').addEventListener('click', function () {
      playClick();
      setupState.boardHintVisible = setupState.playerCount <= 4;
      renderSetup();
    });
    document.querySelectorAll('.headstart-opt').forEach(btn => {
      btn.addEventListener('click', function () {
        playClick();
        setupState.headStartCount = Number(btn.dataset.count) || 1;
        renderSetup();
      });
    });
    document.querySelectorAll('.count-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        playClick();
        setupState.playerCount = Number(btn.dataset.count) || 4;
        setupState.boardHintVisible = false;
        renderSetup();
      });
    });
    $('btn-start-match').addEventListener('click', function () {
      playClick();
      startMatchFromSetup();
    });

    // Game Screen
    $('btn-game-home').addEventListener('click', function () {
      playClick();
      if (engine && !engine.winner) {
        Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
      }
      clearPendingMatchTimers();
      navigateTo('HOME', { skipHistory: true });
    });
    $('btn-game-pause').addEventListener('click', function () {
      playClick();
      if (engine && !engine.winner) {
        Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
      }
      $('modal-pause').classList.remove('hidden');
    });
    $('btn-game-sound').addEventListener('click', function () {
      const next = !rules.soundEnabled;
      rules = Object.assign({}, rules, { soundEnabled: next });
      Ludo.Storage.saveRules(rules);
      Ludo.Audio.applyRules(rules);
      if (next) playClick();
      updateSoundToggleIcon();
    });
    const boardCanvas = $('game-board-canvas');
    boardCanvas.addEventListener('click', function (ev) {
      if (!engine || engine.winner || isAnimatingMove || isRollingDice) return;
      const active = engine.activePlayer();
      if (!active || active.type !== 'HUMAN') return;
      if (!engine.hasRolled) {
        const hitDiceColor = Ludo.BoardRenderer.hitTestDice(ev.clientX, ev.clientY);
        if (hitDiceColor && hitDiceColor === active.color) {
          performDiceRoll(hitDiceColor);
        }
        return;
      }
      const hitId = Ludo.BoardRenderer.hitTestToken(ev.clientX, ev.clientY);
      if (hitId) {
        executeTokenMove(hitId);
      }
    });
    boardCanvas.addEventListener('pointermove', function (ev) {
      if (!engine || engine.winner || isAnimatingMove || isRollingDice) {
        boardCanvas.style.cursor = 'default';
        return;
      }
      const active = engine.activePlayer();
      if (!active || active.type !== 'HUMAN') {
        boardCanvas.style.cursor = 'default';
        return;
      }
      if (!engine.hasRolled) {
        const hitDiceColor = Ludo.BoardRenderer.hitTestDice(ev.clientX, ev.clientY);
        boardCanvas.style.cursor = (hitDiceColor && hitDiceColor === active.color) ? 'pointer' : 'default';
      } else {
        const hitId = Ludo.BoardRenderer.hitTestToken(ev.clientX, ev.clientY);
        boardCanvas.style.cursor = hitId ? 'pointer' : 'default';
      }
    });

    // Shop
    $('btn-shop-back').addEventListener('click', function () { playClick(); navigateBack(); });
    document.querySelectorAll('.shop-tab').forEach(tab => {
      tab.addEventListener('click', function () {
        playClick();
        shopCategory = tab.dataset.category || 'BOARD';
        shopNotice = null;
        renderShop();
      });
    });
    $('btn-dismiss-notice').addEventListener('click', function () {
      playClick();
      shopNotice = null;
      renderShop();
    });

    // Stats, Rules, Guide
    $('btn-stats-back').addEventListener('click', function () { playClick(); navigateBack(); });
    $('btn-stats-shop').addEventListener('click', function () { playClick(); navigateTo('SHOP'); });
    $('btn-rules-back').addEventListener('click', function () { playClick(); navigateBack(); });
    $('btn-rules-shop').addEventListener('click', function () { playClick(); navigateTo('SHOP'); });
    $('btn-guide-back').addEventListener('click', function () { playClick(); navigateBack(); });
    $('btn-guide-shop').addEventListener('click', function () { playClick(); navigateTo('SHOP'); });

    // Modals
    $('btn-pause-resume').addEventListener('click', function () {
      playClick();
      $('modal-pause').classList.add('hidden');
    });
    $('btn-pause-home').addEventListener('click', function () {
      playClick();
      $('modal-pause').classList.add('hidden');
      if (engine && !engine.winner) {
        Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
      }
      clearPendingMatchTimers();
      navigateTo('HOME', { skipHistory: true });
    });

    $('btn-reset-cancel').addEventListener('click', function () {
      playClick();
      $('modal-reset').classList.add('hidden');
    });
    $('btn-reset-confirm').addEventListener('click', function () {
      playClick();
      Ludo.Shop.resetAll();
      rules = Ludo.Storage.getRules();
      Ludo.Audio.applyRules(rules);
      applyCurrentTheme();
      clearPendingMatchTimers();
      engine = null;
      shopNotice = null;
      $('modal-reset').classList.add('hidden');
      renderSettings();
      renderHome();
    });

    $('btn-preview-close').addEventListener('click', function () {
      playClick();
      closePreviewModal();
    });
    $('modal-preview').addEventListener('click', function (ev) {
      if (ev.target === $('modal-preview')) {
        playClick();
        closePreviewModal();
      }
    });
    $('btn-preview-board-toggle').addEventListener('click', function () {
      playClick();
      previewIsHex = !previewIsHex;
      refreshPreviewModalControls();
    });
    $('btn-preview-action').addEventListener('click', function () {
      if (!previewItem) return;
      playClick();
      const defId = Ludo.Themes.defaultIdFor(previewItem.type);
      if (previewItem.isSelected && previewItem.id !== defId) {
        handleShopAction('unequip', previewItem.id);
      } else if (previewItem.isUnlocked && !previewItem.isSelected) {
        handleShopAction('equip', previewItem.id);
      } else if (!previewItem.isUnlocked) {
        handleShopAction('buy', previewItem.id);
      }
    });

    // Victory Actions
    $('btn-victory-again').addEventListener('click', function () {
      playClick();
      Ludo.Victory.hide();
      if (lastMatchConfig) {
        startEngineMatch(new Ludo.Engine.LudoGameEngine({
          initialPlayers: createPlayersFromSetup(lastMatchConfig),
          gameMode: lastMatchConfig.gameMode,
          rules: lastMatchConfig.rules,
          boardType: lastMatchConfig.boardType
        }), 0);
      } else {
        navigateTo('SETUP', { skipHistory: true });
      }
    });
    $('btn-victory-home').addEventListener('click', function () {
      playClick();
      Ludo.Victory.hide();
      clearPendingMatchTimers();
      navigateTo('HOME', { skipHistory: true });
    });
    $('btn-victory-stats').addEventListener('click', function () {
      playClick();
      Ludo.Victory.hide();
      clearPendingMatchTimers();
      navigateTo('STATS', { skipHistory: true });
    });

    // Keyboard & Lifecycle
    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (!$('modal-preview').classList.contains('hidden')) {
        closePreviewModal();
      } else if (!$('modal-reset').classList.contains('hidden')) {
        $('modal-reset').classList.add('hidden');
      } else if (!$('modal-pause').classList.contains('hidden')) {
        $('modal-pause').classList.add('hidden');
      } else if (currentScreen === 'GAME' && $('overlay-victory').classList.contains('hidden')) {
        $('modal-pause').classList.remove('hidden');
      } else if (currentScreen !== 'HOME') {
        navigateBack();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (engine && !engine.winner) {
          Ludo.Storage.saveActiveGame(engine.toSavedState(matchElapsedSeconds));
        }
        Ludo.Audio.onAppBackgrounded();
      } else {
        Ludo.Audio.onAppForegrounded();
      }
    });

    global.addEventListener('resize', function () {
      if (currentScreen === 'HOME') {
        Ludo.BoardRenderer.drawMiniHexBoard($('home-mini-hex-canvas'), themePrefs.boardThemeId, themePrefs.tokenThemeId);
      } else if (currentScreen === 'SETUP') {
        drawSetupBoardPreviews();
      } else if (currentScreen === 'GAME') {
        renderGameHud();
      }
    });
  }

  function init() {
    rules = Ludo.Storage.getRules();
    applyCurrentTheme();
    Ludo.Audio.init(rules);
    bindEvents();
    navigateTo('HOME', { skipHistory: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
