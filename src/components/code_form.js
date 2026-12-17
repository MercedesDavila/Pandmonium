
import React, { Component } from "react";
import { Redirect } from "react-router-dom";

import {
  signInAnonymously,
  validateAccessCode
} from "../firebase";

class CodeForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      noEmpleado: "",
      valid: false,
      message: "",
      loading: false
    };

    this.onChange = this.onChange.bind(this);
    this.onClick = this.onClick.bind(this);
  }

  onChange(e) {
    this.setState({
      [e.target.name]: e.target.value,
      message: ""
    });
  }

  async onClick() {
    const code = this.state.noEmpleado.trim();

    if (!code) {
      this.setState({
        message: "INGRESA TU CÓDIGO"
      });
      return;
    }

    this.setState({
      loading: true,
      message: ""
    });

    try {
      const isValid = await validateAccessCode(code);

      if (!isValid) {
        this.setState({
          noEmpleado: "",
          valid: false,
          loading: false,
          message: "CÓDIGO INCORRECTO"
        });
        return;
      }

      await signInAnonymously();

      this.setState({
        valid: true,
        loading: false,
        message: ""
      });

    } catch (error) {
      console.error("Error al ingresar:", error);
console.error("Código del error:", error.code);
  console.error("Mensaje:", error.message);

  this.setState({
    loading: false,
    message: `${error.code || "ERROR"}: ${error.message}`
  });
      this.setState({
        loading: false,
        message: "NO SE PUDO VALIDAR EL ACCESO"
      });
    }
  }

  render() {
    const { noEmpleado, valid, message, loading } = this.state;

    if (valid) {
      return <Redirect to="/Places" />;
    }

    return (
      <form className="input-btn-form">
        <p className="unregistrer-msn">{message}</p>

        <input
          placeholder="Ingresa tu código"
          value={noEmpleado}
          name="noEmpleado"
          className="input-login"
          type="password"
          onChange={this.onChange}
        />

        <br />

        <button
          type="button"
          className="btn-green"
          onClick={this.onClick}
          disabled={loading}
        >
          {loading ? "VALIDANDO..." : "ENTRAR"}
        </button>
      </form>
    );
  }
}

export default CodeForm;
