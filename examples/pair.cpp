#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    vector<int> a{8,3,7,2,6,4,9,1};
    sort(a.begin(), a.end());
    int i=0, j=int(a.size())-1;
    while(i<j){
        int sum=a[i]+a[j];
        if(sum==9){cout<<i<<' '<<j; break;}
        if(sum<9) ++i;
        else --j;
    }
}
