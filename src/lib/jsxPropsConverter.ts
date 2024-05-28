export function convertHtmlToJsx(htmlString: string): string {
  // Create a mapping of HTML attributes to JSX attributes
  const htmlToJsxMap: Record<string, string> = {
    class: "className",
    for: "htmlFor",
    onclick: "onClick",
    onchange: "onChange",
    oninput: "onInput",
    onfocus: "onFocus",
    onblur: "onBlur",
    onmouseover: "onMouseOver",
    onmouseout: "onMouseOut",
    onkeydown: "onKeyDown",
    onkeyup: "onKeyUp",
    onkeypress: "onKeyPress",
    style: "style",
    frameborder: "frameBorder",
    allowfullscreen: "allowFullScreen",
    allowtransparency: "allowTransparency",
    marginwidth: "marginWidth",
    marginheight: "marginHeight",
    scrolling: "scrolling",
    // Add more mappings as needed
  };

  // Convert style attribute value to a JavaScript object
  function convertStyleStringToObject(styleString: string): string {
    const styles = styleString.split(";").filter(Boolean);
    const styleObject: Record<string, string> = {};
    styles.forEach((style) => {
      const [property, value] = style.split(":").map((item) => item.trim());
      if (property && value) {
        // Convert property name to camelCase
        const camelCasedProperty = property.replace(
          /-([a-z])/g,
          (match, letter) => letter.toUpperCase(),
        );
        styleObject[camelCasedProperty] = value;
      }
    });
    return JSON.stringify(styleObject);
  }

  // Create a regex pattern to match HTML attributes
  const pattern = new RegExp(
    `\\b(${Object.keys(htmlToJsxMap).join("|")})\\b\\s*=\\s*(['"])(.*?)\\2`,
    "gi",
  );

  // Replace HTML attributes with JSX attributes using the mapping
  const jsxString = htmlString.replace(pattern, (match, p1, p2, p3) => {
    let jsxAttribute = `${htmlToJsxMap[p1.toLowerCase()]}=`;

    if (p1.toLowerCase() === "style") {
      jsxAttribute += `{${convertStyleStringToObject(p3)}}`;
    } else if (
      ["allowfullscreen", "allowtransparency"].includes(p1.toLowerCase())
    ) {
      jsxAttribute += `{${p3.toLowerCase() === "true" ? "true" : "false"}}`;
    } else if (!isNaN(parseInt(p3))) {
      jsxAttribute += `{${p3}}`;
    } else {
      jsxAttribute += `${p2}${p3}${p2}`;
    }

    return jsxAttribute;
  });

  return jsxString;
}
