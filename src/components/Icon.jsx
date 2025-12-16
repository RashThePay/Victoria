export function Icon({ icon }) {
    return (
        <div style={{
            width: "auto",
            minWidth: "1.5em",
            minHeight: "1.5em",
            height: "100%",
            aspectRatio: '1 / 1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 'inherit',
            pointerEvents: 'none',
            backgroundImage: `url(/Victoria/icons/${icon}.png)`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            padding: '0.25em',
            backgroundOrigin: 'padding-box',
            backgroundClip: 'padding-box',
            color: 'transparent',
        }}>
            {"  "}
        </div>
    );
}

export function I(icon) {
    return <Icon icon={icon} />;
}