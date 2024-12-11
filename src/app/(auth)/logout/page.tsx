import FormLogin from '@/components/client/login/form-login';
import { getSession } from '@/modules/auth/get-session';
import { redirect } from 'next/navigation';

export default async function Page() {
  const session = await getSession();
  if (session.token) {
    redirect('/');
  }
  return (
    <div>
      {/* <link rel="stylesheet" href="
https://cms.vtranslate.vn/assets/global/css/bootstrap.min.css" />
      <link rel="stylesheet" href="
https://cms.vtranslate.vn/assets/admin_reviewer/css/vendor/bootstrap-toggle.min.css" />
      <link rel="stylesheet" href="
https://cms.vtranslate.vn/assets/global/css/all.min.css" />
      <link rel="stylesheet" href="
https://cms.vtranslate.vn/assets/global/css/line-awesome.min.css" />
      <link rel="stylesheet" href="
https://cms.vtranslate.vn/assets/global/css/select2.min.css" />
      <link rel="stylesheet" href="
https://cms.vtranslate.vn/assets/admin_reviewer/css/app.css" />
      <link rel="stylesheet" href="
https://cms.vtranslate.vn/assets/global/css/iziToast.min.css" />



      <div
        className="login-main"
        style={{ backgroundImage: 'url("http://103.168.58.223:8211/assets/admin_reviewer/images/login.jpg")' }}
      >
        <div className="container custom-container">
          <div className="row justify-content-center">
            <div className="col-xxl-5 col-xl-5 col-lg-6 col-md-8 col-sm-11">
              <div className="login-area">
                <div className="login-wrapper">
                  <div className="login-wrapper__top">
                    <h3 className="title text-white">
                      Welcome to <strong>Vietnam</strong>
                    </h3>
                    <p className="text-white">Login to Vietnam</p>
                  </div>
                  <FormLogin />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      <script src="https://cms.vtranslate.vn/assets/global/js/jquery-3.6.0.min.js"></script>
      <script src="https://cms.vtranslate.vn/assets/global/js/bootstrap.bundle.min.js"></script>
      <script src="https://cms.vtranslate.vn/assets/admin_reviewer/js/vendor/bootstrap-toggle.min.js"></script>
      <script src="https://cms.vtranslate.vn/assets/admin_reviewer/js/vendor/jquery.slimscroll.min.js"></script>
      <script src="https://cms.vtranslate.vn/assets/global/js/iziToast.min.js"></script>
      <script src="https://cms.vtranslate.vn/assets/admin_reviewer/js/nicEdit.js"></script>
      <script src="https://cms.vtranslate.vn/assets/global/js/select2.min.js"></script>
      <script src="https://cms.vtranslate.vn/assets/admin_reviewer/js/cuModal.js"></script>
      <script src="https://cms.vtranslate.vn/assets/admin_reviewer/js/app.js"></script> */}
    </div>
  );
}