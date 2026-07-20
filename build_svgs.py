import os

def generate_svg(theme):
    is_dark = theme == 'dark'
    
    # Colors based on specs
    bg_color = '#030712' if is_dark else '#FFFFFF'
    panel_bg = '#0F172A' if is_dark else '#F8FAFC'
    primary = '#F8FAFC' if is_dark else '#0F172A'
    secondary = '#94A3B8' if is_dark else '#475569'
    
    # Accents
    accent_purple = '#7c3aed' if is_dark else '#8b5cf6'
    accent_cyan = '#22d3ee' if is_dark else '#0ea5e9'
    accent_emerald = '#10b981' if is_dark else '#10b981'
    
    panel_opacity = "0.75" if is_dark else "0.85"

    skills = ["Java", "Spring Boot", "React", "System Design", "Cloud", "MongoDB", "MySQL", "Docker", "AWS", "GitHub"]

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1180" height="610" viewBox="0 0 1180 610" fill="none">
    <defs>
        <!-- Background Gradients -->
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="{bg_color}" />
            <stop offset="50%" stop-color="{'#080E1A' if is_dark else '#F1F5F9'}" />
            <stop offset="100%" stop-color="{bg_color}" />
            <animateTransform attributeName="gradientTransform" type="translate" values="0 0; 5 -5; 0 0" dur="10s" repeatCount="indefinite" />
        </linearGradient>

        <radialGradient id="aurora1" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stop-color="{accent_purple}" stop-opacity="0.25" />
            <stop offset="100%" stop-color="{accent_purple}" stop-opacity="0" />
        </radialGradient>
        
        <radialGradient id="aurora2" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stop-color="{accent_cyan}" stop-opacity="0.25" />
            <stop offset="100%" stop-color="{accent_cyan}" stop-opacity="0" />
        </radialGradient>

        <!-- Borders and Glass Gradients -->
        <linearGradient id="glassBorder" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="{primary}" stop-opacity="0.3" />
            <stop offset="100%" stop-color="{primary}" stop-opacity="0.05" />
            <animateTransform attributeName="gradientTransform" type="translate" values="-0.1 0; 0.1 0; -0.1 0" dur="6s" repeatCount="indefinite" />
        </linearGradient>

        <linearGradient id="pillBorder" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="{accent_cyan}" />
            <stop offset="50%" stop-color="{accent_purple}" />
            <stop offset="100%" stop-color="{accent_emerald}" />
            <animateTransform attributeName="gradientTransform" type="translate" values="-0.5 0; 0.5 0; -0.5 0" dur="4s" repeatCount="indefinite" />
        </linearGradient>

        <!-- Filters -->
        <filter id="blurLg" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="80" />
        </filter>
        <filter id="shadowLg" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="20" stdDeviation="25" flood-color="{'#000' if is_dark else '#94A3B8'}" flood-opacity="{'0.6' if is_dark else '0.2'}" />
        </filter>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
            </feMerge>
        </filter>
    </defs>

    <!-- Base Canvas -->
    <rect width="1180" height="610" rx="30" fill="url(#bgGrad)" />

    <!-- Animated Aurora Background -->
    <circle cx="300" cy="150" r="400" fill="url(#aurora1)" filter="url(#blurLg)">
        <animate attributeName="cx" values="300; 450; 300" dur="20s" repeatCount="indefinite" />
        <animate attributeName="cy" values="150; 250; 150" dur="25s" repeatCount="indefinite" />
    </circle>
    <circle cx="900" cy="450" r="450" fill="url(#aurora2)" filter="url(#blurLg)">
        <animate attributeName="cx" values="900; 750; 900" dur="22s" repeatCount="indefinite" />
        <animate attributeName="cy" values="450; 300; 450" dur="27s" repeatCount="indefinite" />
    </circle>

    <!-- Floating Particles -->
    <g opacity="0.6">
        <circle cx="150" cy="100" r="3" fill="{accent_cyan}" filter="url(#glow)">
            <animate attributeName="cy" values="100; 80; 100" dur="8s" repeatCount="indefinite" />
        </circle>
        <circle cx="1050" cy="200" r="2.5" fill="{accent_purple}" filter="url(#glow)">
            <animate attributeName="cy" values="200; 170; 200" dur="12s" repeatCount="indefinite" />
        </circle>
        <circle cx="850" cy="500" r="3.5" fill="{accent_emerald}" filter="url(#glow)">
            <animate attributeName="cy" values="500; 530; 500" dur="10s" repeatCount="indefinite" />
        </circle>
    </g>

    <!-- Split Layout Container -->
    <g transform="translate(35, 35)">
        
        <!-- LEFT PANEL (Portrait - 38%) -->
        <g transform="translate(0, 0)">
            <!-- Floating Animation -->
            <animateTransform attributeName="transform" type="translate" values="0 0; 0 -8; 0 0" dur="8s" repeatCount="indefinite" />
            
            <rect width="420" height="540" rx="24" fill="{panel_bg}" fill-opacity="{panel_opacity}" stroke="url(#glassBorder)" stroke-width="1.5" filter="url(#shadowLg)" />
            
            <!-- Reflection Line -->
            <rect x="2" y="2" width="416" height="30" rx="22" fill="#FFFFFF" opacity="0.05" />

            <!-- Portrait Inner Glass Frame -->
            <g transform="translate(40, 60)">
                <rect width="340" height="420" rx="16" fill="{bg_color}" fill-opacity="0.4" stroke="{accent_cyan}" stroke-opacity="0.3" stroke-width="1.5" />
                <rect width="340" height="420" rx="16" fill="none" stroke="url(#glassBorder)" stroke-width="1" />
                
                <!-- Inner Blue/Purple Lighting -->
                <circle cx="170" cy="210" r="150" fill="url(#aurora1)" opacity="0.4" filter="url(#blurLg)" />
                
                <!-- ASCII Portrait -->
                <g font-family="monospace" font-size="12" fill="{primary}" opacity="0.9" transform="translate(90, 80)">
                    <text x="0" y="20"> .-''''''-.</text>
                    <text x="0" y="36"> .'  .--.  '-.</text>
                    <text x="0" y="52"> .' / /\\ \ '.</text>
                    <text x="0" y="68"> / / / \\ \ \</text>
                    <text x="0" y="84"> | | | () | |</text>
                    <text x="0" y="100"> | | | __ | |</text>
                    <text x="0" y="116"> | | | /__\ | |</text>
                    <text x="0" y="132"> | | | __ | |</text>
                    <text x="0" y="148"> ; | | (__) | ;</text>
                    <text x="0" y="164">  \ \ \____/ / /</text>
                    <text x="0" y="180">   '. '._____.-' .'</text>
                    <text x="0" y="196">     '-._____.-'</text>
                    <text x="0" y="212">   .--. /| |\ .--.</text>
                    <text x="0" y="228">  .-' _ /_|_|_\ _ '-.</text>
                    <text x="0" y="244"> / .-' / / \ \ '-. \</text>
                    <text x="0" y="260">.-'___.-._/ / \_.-'__'.</text>
                    <animate attributeName="opacity" values="0.8; 1; 0.8" dur="6s" repeatCount="indefinite" />
                </g>
            </g>
        </g>

        <!-- RIGHT PANEL (Terminal - 62%) -->
        <g transform="translate(450, 0)">
            <rect width="660" height="540" rx="24" fill="{panel_bg}" fill-opacity="{panel_opacity}" stroke="url(#glassBorder)" stroke-width="1.5" filter="url(#shadowLg)" />
            
            <!-- Reflection Line -->
            <rect x="2" y="2" width="656" height="30" rx="22" fill="#FFFFFF" opacity="0.05" />

            <!-- macOS Window Controls -->
            <g transform="translate(30, 25)">
                <circle cx="0" cy="0" r="7" fill="#ef4444" filter="url(#glow)" />
                <circle cx="24" cy="0" r="7" fill="#eab308" filter="url(#glow)" />
                <circle cx="48" cy="0" r="7" fill="#22c55e" filter="url(#glow)" />
            </g>

            <!-- Header -->
            <g transform="translate(40, 90)">
                <text font-family="'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="34" font-weight="bold" fill="{primary}">
                    Hi 👋 I'm Mohamednishar J
                    <animate attributeName="opacity" values="0;1" dur="1.5s" fill="freeze" />
                </text>

                <!-- Typing Animation -->
                <g transform="translate(0, 45)" font-family="monospace" font-size="22">
                    <text fill="{accent_purple}">&gt; </text>
                    <g fill="{accent_cyan}" transform="translate(25, 0)">
                        <text opacity="0">Software Engineer<animate attributeName="opacity" values="1;1;0;0;0;0;0" keyTimes="0;0.12;0.13;0.25;0.26;0.99;1" dur="20s" repeatCount="indefinite" /></text>
                        <text opacity="0">Java Developer<animate attributeName="opacity" values="0;0;1;1;0;0;0" keyTimes="0;0.13;0.14;0.26;0.27;0.99;1" dur="20s" repeatCount="indefinite" /></text>
                        <text opacity="0">Spring Boot Developer<animate attributeName="opacity" values="0;0;1;1;0;0;0" keyTimes="0;0.27;0.28;0.40;0.41;0.99;1" dur="20s" repeatCount="indefinite" /></text>
                        <text opacity="0">Backend Engineer<animate attributeName="opacity" values="0;0;1;1;0;0;0" keyTimes="0;0.41;0.42;0.54;0.55;0.99;1" dur="20s" repeatCount="indefinite" /></text>
                        <text opacity="0">Full Stack Developer<animate attributeName="opacity" values="0;0;1;1;0;0;0" keyTimes="0;0.55;0.56;0.68;0.69;0.99;1" dur="20s" repeatCount="indefinite" /></text>
                        <text opacity="0">AI Enthusiast<animate attributeName="opacity" values="0;0;1;1;0;0;0" keyTimes="0;0.69;0.70;0.82;0.83;0.99;1" dur="20s" repeatCount="indefinite" /></text>
                        <text opacity="0">Problem Solver<animate attributeName="opacity" values="0;0;1;1;0;0;0" keyTimes="0;0.83;0.84;0.98;0.99;0.99;1" dur="20s" repeatCount="indefinite" /></text>
                    </g>
                    <!-- Blinking Cursor -->
                    <rect x="290" y="-18" width="12" height="24" fill="{primary}">
                        <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
                    </rect>
                </g>
            </g>

            <!-- Information Details -->
            <g transform="translate(40, 200)" font-family="'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="16">
                <g opacity="0"><animate attributeName="opacity" values="0;1" dur="1s" begin="0.5s" fill="freeze" />
                    <text fill="{secondary}" font-weight="600">Location:</text>
                    <text x="140" fill="{primary}">Tamil Nadu, India</text>
                </g>
                <g opacity="0" transform="translate(0, 35)"><animate attributeName="opacity" values="0;1" dur="1s" begin="0.8s" fill="freeze" />
                    <text fill="{secondary}" font-weight="600">Education:</text>
                    <text x="140" fill="{primary}">Integrated M.Tech CSE, Sri Krishna College of Engineering and Technology</text>
                </g>
                <g opacity="0" transform="translate(0, 70)"><animate attributeName="opacity" values="0;1" dur="1s" begin="1.1s" fill="freeze" />
                    <text fill="{secondary}" font-weight="600">Current Focus:</text>
                    <text x="140" fill="{primary}">Java, Spring Boot, React, System Design, Cloud</text>
                </g>
                <g opacity="0" transform="translate(0, 105)"><animate attributeName="opacity" values="0;1" dur="1s" begin="1.4s" fill="freeze" />
                    <text fill="{secondary}" font-weight="600">Portfolio:</text>
                    <text x="140" fill="{accent_cyan}">nisharj.github.io</text>
                </g>
                <g opacity="0" transform="translate(0, 140)"><animate attributeName="opacity" values="0;1" dur="1s" begin="1.7s" fill="freeze" />
                    <text fill="{secondary}" font-weight="600">Email:</text>
                    <text x="140" fill="{accent_cyan}">mohamednisharj@gmail.com</text>
                </g>
            </g>

            <!-- Tech Stack Pills -->
            <g transform="translate(40, 400)">
                <!-- Group of pills dynamically positioned -->
"""
    
    # Add Skills dynamically
    x_offset = 0
    y_offset = 0
    for i, skill in enumerate(skills):
        if x_offset > 500:
            x_offset = 0
            y_offset += 45
        width = 40 + len(skill) * 9
        svg += f"""
                <g transform="translate({x_offset}, {y_offset})" filter="url(#shadowLg)">
                    <rect width="{width}" height="32" rx="16" fill="{bg_color}" fill-opacity="0.8" stroke="url(#pillBorder)" stroke-width="1.5" />
                    <text x="{width/2}" y="21" font-family="'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="13" font-weight="600" fill="{primary}" text-anchor="middle">{skill}</text>
                </g>"""
        x_offset += width + 15

    svg += """
            </g>
        </g>
    </g>
</svg>"""
    return svg

def main():
    dark_svg = generate_svg('dark')
    light_svg = generate_svg('light')
    
    with open('D:/Works/quiz_end/assets/dark.svg', 'w', encoding='utf-8') as f:
        f.write(dark_svg)
        
    with open('D:/Works/quiz_end/assets/light.svg', 'w', encoding='utf-8') as f:
        f.write(light_svg)
        
    print("Successfully generated SVGs")

if __name__ == '__main__':
    main()

