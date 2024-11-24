interface MyProps {
  readonly visible: boolean,
  readonly subject: string,
  readonly message: string
}

const StyleIndent20px = {
  padding: "0px 20px",
}

const Header = (props: MyProps) => {
  return (
    <>
      <p><big><b>React 18:</b></big> hooks</p>
      { props.visible == true &&
        <div id="OK" style={StyleIndent20px}>
          <p>Subject: {props.subject}</p>
          <p>overview: <small>{props.message}</small></p>
        </div>
        ||
        <div id="NG" style={StyleIndent20px}>
          <p>Visible: NG</p>
        </div>
      }
    </>
  )
}
export default Header;