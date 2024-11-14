import React from 'react';

interface MyProps {
  readonly visible: string,
  readonly subject: string,
  readonly message: string
}

export default class Header extends React.Component <MyProps> {
  render() {
    return (
      <> {
        this.props.visible == null || this.props.visible == "" || /* なにもしない */

        this.props.visible == "OK" &&
        <div id="OK">
          <p><b>Subject: </b><big><u>{this.props.subject}</u></big></p>
          <p>overview: <small>{this.props.message}</small></p>
        </div> ||

        <div id="NG">
          <p>Visible: NG ({this.props.visible})</p>
        </div>
      }
      </>
    )
  }
}
