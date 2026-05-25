import swal from 'sweetalert';

export function useFlash() {
    function flash(message, level = 'success') {
      return swal('Success', message, level);
    }

    return { flash };
    //
}