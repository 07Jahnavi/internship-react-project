import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

  return (
    <div className="register-page">

      <div className="register-form">

        <h2 className="register-title">Create your PopX account</h2>

        <div className="form-group">
          <label>Full Name<span>*</span></label>
          <input type="text" placeholder="Marry Doe"/>
        </div>

        <div className="form-group">
          <label>Phone number<span>*</span></label>
          <input type="text" placeholder="Marry Doe"/>
        </div>

        <div className="form-group">
          <label>Email address<span>*</span></label>
          <input type="email" placeholder="Marry Doe"/>
        </div>

        <div className="form-group">
          <label>Password<span>*</span></label>
          <input type="password" placeholder="Marry Doe"/>
        </div>

        <div className="form-group">
          <label>Company name</label>
          <input type="text" placeholder="Marry Doe"/>
        </div>

        <div className="agency-group">
          <p>Are you an Agency?<span>*</span></p>

          <div className="radio-group">
            <label>
              <input type="radio" name="agency"/> Yes
            </label>

            <label>
              <input type="radio" name="agency"/> No
            </label>
          </div>
        </div>

      </div>

      <button
        className="create-btn"
        onClick={()=>navigate("/account")}
      >
        Create Account
      </button>

    </div>
  );
}

export default Register;